---
sidebar_position: 3
title: Bridging Python (rclpy)
---

# Bridging Python to ROS 2

Since modern AI is dominated by Python (PyTorch, TensorFlow, OpenAI API), we need a way effectively control our robot using Python. **rclpy** (ROS Client Library for Python) is our bridge.

## Setting up a Python Node

A standard ROS 2 node acts as a class that inherits from `rclpy.node.Node`.

### The "Brain" Publisher

Let's create a simple node representing an AI Brain that publishes a command to a robot.

```python title="simple_publisher.py"
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class BrainNode(Node):
    def __init__(self):
        super().__init__('ai_brain_node')
        # Create a publisher on the 'voice_commands' topic
        self.publisher_ = self.create_publisher(String, 'voice_commands', 10)
        # Create a timer to publish every 2 seconds
        self.timer = self.create_timer(2.0, self.publish_command)
        self.i = 0

    def publish_command(self):
        msg = String()
        msg.data = f'Command {self.i}: "Move Forward"'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    brain_node = BrainNode()
    
    # Block until the node is shut down (Ctrl+C)
    rclpy.spin(brain_node)

    brain_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Key Concepts in the Code

1.  **`rclpy.init(args=args)`**: Initializes the ROS 2 communications for this process.
2.  **`Node('ai_brain_node')`**: Gives our node a unique name on the network.
3.  **`create_publisher`**: Declares that we will send messages of type `String` on the topic `voice_commands`.
4.  **`create_timer`**: Uses ROS 2's event loop to trigger a callback periodically, avoiding `while True` loops which can block the system.
5.  **`rclpy.spin()`**: The "infinite loop" that keeps the node alive, listening for incoming events (like timer ticks or incoming data).

## Integrating with AI Agents

To make this a true "AI" node, you would replace the hardcoded "Move Forward" string with a call to an LLM:

```python
def publish_command(self):
    # Pseudo-code for AI integration
    user_input = "Go to the kitchen"
    ai_action = my_llm_agent.decide_action(user_input) 
    # ai_action might be "geometry_msgs/Twist(linear=1.0)"
    
    msg = String()
    msg.data = str(ai_action)
    self.publisher_.publish(msg)
```

This pattern allows your mental model (the LLM) to be completely decoupled from the physical execution (the Robot drivers).
