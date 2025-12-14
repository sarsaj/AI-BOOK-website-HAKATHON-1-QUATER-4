---
sidebar_position: 3
title: Unity Rendering
---

# High-Fidelity Rendering in Unity

While Gazebo is great for physics, it lacks the visual fidelity needed for modern Computer Vision (VLA). We use Unity to create "Digital Twin" environments that look like real homes.

## The Setup: ROS-TCP-Connector

Unity communicates with ROS 2 via the **ROS-TCP-Endpoint**.
- **ROS Side**: A node running `ros_tcp_endpoint` acts as a server.
- **Unity Side**: The `Robotics-Nav2-SLAM` package connects as a client.

```mermaid
graph LR
    A[Unity Scene] -- TCP/IP --> B[ROS-TCP-Endpoint]
    B -- ROS Topics --> C[ROS 2 Network]
```

## Importing URDF to Unity

Unity has a dedicated **URDF Importer** package.
1.  **Drag and Drop**: Pull your `.urdf` file into the Unity Assets folder.
2.  **Generate**: Right-click -> "Import Robot from URDF".
3.  **Articulation Bodies**: Unity converts ROS "Joints" into Unity "Articulation Body" components.

## Building the Environment

For VLA (Vision-Language-Action), the robot needs to understand semantic concepts ("Kitchen", "Cup", "Trash Can").

1.  **Assets**: Use the Unity Asset Store to download a "Modern Apartment" pack.
2.  **Lighting**: Bake lighting maps to create realistic shadows.
3.  **Physics Material**: Add colliders to walls and floors so the robot doesn't walk through them.

## Synthetic Data Generation

One of Unity's superpowers is generating labelled data.
- **Semantic Segmentation**: You can render a "Ground Truth" view where every object is colored by its class (Cup=Red, Table=Blue).
- **Domain Randomization**: Randomly change the color of the floor or intensity of lights every 10 seconds to make the AI robust.

:::info
By training your vision model in Unity with Domain Randomization, you can often deploy it to the real world without any fine-tuning (Zero-Shot Transfer).
:::
