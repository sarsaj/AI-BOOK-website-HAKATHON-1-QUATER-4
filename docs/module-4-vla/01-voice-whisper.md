---
sidebar_position: 2
title: Voice-to-Action (Whisper)
---

# Voice-to-Action with Whisper

The first step in Human-Robot Interaction (HRI) is hearing. We will use **OpenAI Whisper**, a robust speech-to-text model, to turn audio waves into ROS 2 messages.

## System Architecture

```mermaid
graph LR
    A[Microphone] -->|Audio Stream| B(Whisper Node)
    B -->|Text String| C[ROS Topic: /human_command]
    C -->|String| D[LLM Planner]
```

## The Whisper Node

We created a ROS 2 node that listens to the microphone and publishes text.

### Prerequisites
```bash
pip install openai-whisper sounddevice numpy
```

### The Code

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import whisper
import sounddevice as sd
import numpy as np

class WhisperNode(Node):
    def __init__(self):
        super().__init__('whisper_ear')
        self.publisher_ = self.create_publisher(String, '/human_command', 10)
        self.model = whisper.load_model("base")
        self.get_logger().info("Whisper Model Loaded. Listening...")

    def listen_and_transcribe(self):
        # Record 5 seconds of audio (Simplified for demo)
        fs = 16000  # Sample rate
        seconds = 5
        recording = sd.rec(int(seconds * fs), samplerate=fs, channels=1)
        sd.wait()
        
        # Transcribe
        result = self.model.transcribe(recording)
        text = result["text"]
        
        # Publish
        msg = String()
        msg.data = text
        self.publisher_.publish(msg)
        self.get_logger().info(f'Heard: "{text}"')

def main():
    rclpy.init()
    node = WhisperNode()
    while rclpy.ok():
        node.listen_and_transcribe()
    node.destroy_node()
    rclpy.shutdown()
```

:::note
**Latency**: The "base" model is fast but less accurate. The "large" model is accurate but slow. For a robot, "small" or "base" is usually the sweet spot.
:::
