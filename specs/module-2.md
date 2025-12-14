# Specification: Module 2 - The Digital Twin (Gazebo & Unity)

## 1. Overview
**Title**: The Digital Twin (Gazebo & Unity)
**Goal**: Enable readers to create realistic virtual environments to train and test their robots before deploying to expensive physical hardware.

## 2. Learning Objectives
- Define what a Digital Twin is and why it reduces "Sim2Real" gap.
- Configure physical properties (mass, friction, gravity) in Gazebo.
- Integrate Unity for high-fidelity Human-Robot Interaction (HRI) scenarios.
- Simulate critical sensors: LiDAR, Depth Cameras, and IMUs.

## 3. Content Breakdown

### 3.1 Chapter 1: The Physics of Simulation (Gazebo)
- **Concept**: The "Digital Twin". Why simulation is safer and faster.
- **Physics Engine**: How Gazebo handles rigid body dynamics (ODE/Bullet).
- **Activity**: Spawn the URDF from Module 1 into an empty world with gravity. Watch it fall.

### 3.2 Chapter 2: High-Fidelity Rendering (Unity)
- **Focus**: Visual realism for Computer Vision training.
- **Workflow**: 
    1. Import URDF into Unity.
    2. Setup ROS-TCP-Connector (Bridge).
    3. Create a domestic environment (Kitchen/Living Room).
- **Key differences**: Gazebo (Physics-first) vs Unity (Visuals-first).

### 3.3 Chapter 3: Eyes and Ears - Simulating Sensors
- **LiDAR**: Ray-casting simulation for obstacle detection.
- **Depth Camera**: Simulating RGB-D point clouds.
- **IMU**: Simulating accelerometer noise and drift.
- **Code**: Adding `<gazebo>` tags to our URDF to attach plugins.

## 4. Assets Required
- Gazebo World file: `empty_world.sdf`.
- Unity Asset: Simple "Kitchen" prefab (description only).
- URDF Supplement: `<sensor>` tags for LiDAR.

## 5. Evaluation
- **Quiz**: When to use Gazebo vs Unity?
- **Exercise**: Add a simulated camera to the robot's head and view the feed in `rqt_image_view`.
