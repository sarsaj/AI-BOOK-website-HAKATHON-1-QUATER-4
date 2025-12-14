# Specification: Module 3 - The AI-Robot Brain (NVIDIA Isaac™)

## 1. Overview
**Title**: The AI-Robot Brain (NVIDIA Isaac™)
**Goal**: Equip the robot with advanced perception and navigation capabilities using NVIDIA's AI robotics stack.

## 2. Learning Objectives
- Understand the role of NVIDIA Isaac Sim in generating photorealistic synthetic data.
- Implement Visual SLAM (Simultaneous Localization and Mapping) using Isaac ROS.
- Configure Nav2 (Navigation 2) for autonomous path planning and obstacle avoidance.

## 3. Content Breakdown

### 3.1 Chapter 1: Photorealism & Synthetic Data (Isaac Sim)
- **Concept**: Why "good enough" physics isn't enough for vision. Ray-tracing, material properties.
- **Tool**: NVIDIA Isaac Sim (Omniverse).
- **Workflow**: USD (Universal Scene Description) pipeline.

### 3.2 Chapter 2: Mapping the World (Isaac ROS VSLAM)
- **Concept**: "Where am I?". Using cameras instead of expensive LiDARs (Visual SLAM).
- **Hardware Acceleration**: Using GPU (CUDA) for high-speed processing.
- **Node**: `isaac_ros_visual_slam`.

### 3.3 Chapter 3: Path Planning (Nav2)
- **Concept**: "How do I get there?".
- **Components**:
    - **Global Planner**: A* or Dijkstra on the map (Long term).
    - **Local Planner**: Controller to avoid dynamic obstacles (Short term).
    - **Costmaps**: 2D grid representing safe/unsafe zones.
- **Activity**: Commanding the robot to go to a coordinate `(x=5, y=2)`.

## 4. Assets Required
- Diagram: Nav2 Architecture (Planners + Controllers).
- Config: `nav2_params.yaml` snippet.
- Code: `navigate_to_pose` python action client.

## 5. Evaluation
- **Quiz**: Difference between Global and Local Planners.
- **Exercise**: Create a script that patrols 4 waypoints in a loop.
