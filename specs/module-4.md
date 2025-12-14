# Specification: Module 4 - Vision-Language-Action (VLA)

## 1. Overview
**Title**: Vision-Language-Action (VLA)
**Goal**: Integrate Large Language Models (LLMs) and Voice AI to give the robot "Common Sense" and natural language understanding.

## 2. Learning Objectives
- Conceptually understand VLA models (e.g., Google's RT-2).
- Implement a Voice Interface using OpenAI Whisper.
- Build a "Cognitive Planner" that translates high-level prompts ("Cleanup") into low-level ROS 2 actions (Pick, Place, Navigate).

## 3. Content Breakdown

### 3.1 Chapter 1: Introduction to VLA
- **Concept**: Traditional robotics (Hard-coded) vs VLA (Semantic understanding).
- **The Loop**: See (Vision) -> Think (Language) -> Do (Action).

### 3.2 Chapter 2: Voice-to-Action (OpenAI Whisper)
- **Tool**: `openai-whisper` Python package.
- **Workflow**: 
    1. Record Audio (Microphone).
    2. Transcribe to Text (Whisper).
    3. Publish Text to ROS Topic `/human/voice_command`.
- **Code**: A Python ROS 2 node that handles audio I/O.

### 3.3 Chapter 3: Cognitive Planning (LLM -> ROS)
- **Concept**: Chain-of-Thought reasoning for robots.
- **Prompt Engineering**: 
    - System Prompt: "You are a robot assistant. Available tools: [navigate_to(room), pick(object)]."
    - User Prompt: "Get me a beer."
    - LLM Output: `[navigate_to("Kitchen"), pick("Beer"), navigate_to("Living Room")]`.
- **Execution**: Parsing the JSON output from the LLM and triggering Nav2/MoveIt actions.

## 4. Assets Required
- Diagram: The VLA Loop (Audio -> Text -> LLM -> JSON -> ROS).
- Code: `voice_commander.py` and `llm_planner.py`.

## 5. Evaluation
- **Exercise**: Modify the System Prompt to give the robot a pirate personality ("Aye captain, navigating to the galley!").
