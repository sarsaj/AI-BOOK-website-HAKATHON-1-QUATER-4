# Specification: Capstone Project - The Autonomous Humanoid

## 1. Overview
**Title**: The Autonomous Humanoid
**Goal**: Integrate Voice, Planning, Navigation, and Perception into a single cohesive demonstration.

## 2. The Scenario
The robot is standing in the Living Room.
**User**: "I left my red mug in the kitchen. Go get it and bring it to the sofa."

**Robot Actions**:
1.  **Hear**: Whisper transcribes the audio.
2.  **Think**: LLM decomposes the task:
    - `navigate_to("Kitchen")`
    - `find_object("Red Mug")`
    - `pick_object("Red Mug")`
    - `navigate_to("Living Room")`
    - `place_object("Sofa")`
3.  **Act**: Exectute the sequence using Nav2 (Navigation) and MoveIt (Manipulation).

## 3. Content Breakdown

### 3.1 Chapter 1: The System Integration
- **Concept**: Wiring it all together. Handling state transitions (e.g., what if the door is locked?).
- **Architecture**:
    - Central `Orchestrator` Node.
    - Behavior Trees for robustness.

### 3.2 Chapter 2: The Full Stack Code
- **Walkthrough**: A line-by-line explanation of `demo_day.py`.
- **Launch Files**: One mega-launch file to start Gazebo, Nav2, MoveIt, and the AI nodes.

### 3.3 Chapter 3: Deployment
- **Sim2Real**: Considerations for moving this code to a real Jetson Orin-powered humanoid.

## 4. Assets Required
- **Mermaid Diagram**: Full System Architecture.
- **Video**: A recorded demo of the simulation (placeholder).

## 5. Evaluation
- **Final Project**: Submit a video of your simulated robot completing a custom task ("Clean the room").
