# Specification: Module 1 - The Robotic Nervous System (ROS 2)

## 1. Overview
**Title**: The Robotic Nervous System (ROS 2)
**Goal**: Teach readers how to use ROS 2 as the middleware for controlling humanoid robots, focusing on communication patterns and Python integration.

## 2. Learning Objectives
- Understand why ROS 2 is the standard for robotics middleware.
- Master the core communication patterns: Nodes, Topics, and Services.
- Build a bridge between AI agents (Python) and robot controllers using `rclpy`.
- Define a robot's physical structure using URDF.

## 3. Content Breakdown

### 3.1 Chapter 1: Introduction to ROS 2
- **Concept**: The "Nervous System" analogy. Why we need middleware (abstraction, modularity).
- **Key Terms**: middleware, DDS (Data Distribution Service), real-time.
- **Example**: A diagram showing multiple nodes (Camera, Motor, Brain) talking over ROS.

### 3.2 Chapter 2: Nodes, Topics, and Services
- **Nodes**: The fundamental processing units.
- **Topics**: Pub/Sub pattern (Asynchronous). Example: Sensor data stream.
- **Services**: Client/Server pattern (Synchronous). Example: "Spawn Object" command.
- **Code Snippet**: `ros2 topic list`, `ros2 node info`.

### 3.3 Chapter 3: Bridging Python to ROS 2 (`rclpy`)
- **Focus**: Writing custom nodes in Python.
- **Tutorial**: Create a "Brain" node that listens to a "Sensor" topic and publishes to a "Motor" topic.
- **Code**:
  ```python
  import rclpy
  from rclpy.node import Node
  # Basic Node structure
  ```

### 3.4 Chapter 4: Robot Body - Understanding URDF
- **Concept**: Unified Robot Description Format (XML).
- **Structure**: Links (bones) and Joints (muscles).
- **Activity**: Define a simple robotic arm in URDF and visualize it.

## 4. Assets Required
- Diagram: ROS 2 Graph (Nodes/Topics).
- Code: `simple_publisher.py` and `simple_subscriber.py`.
- URDF Snippet: `humanoid_leg.xml`.

## 5. Evaluation
- **Quiz**: Difference between Topics and Services.
- **Exercise**: Modify the Python node to speed up the motor based on sensor input.
