---
sidebar_position: 2
title: Nodes, Topics, & Services
---

# Nodes, Topics, and Services

The fundamental building blocks of any ROS 2 system are **Nodes**, and they communicate primarily via **Topics** and **Services**.

## 1. Nodes: The Processing Units

A **Node** is a process that performs computation. A humanoid robot is not one giant program; it is a federation of many small nodes.

- **Camera Node**: Reads images from the hardware.
- **Perception Node**: Takes images, detects faces.
- **Navigation Node**: Plans where to walk.
- **Motor Control Node**: Spins the wheels or joints.

```mermaid
graph TD
    A[Camera Node] -->|Image Data| B(Perception Node)
    B -->|Object Location| C{Brain Node}
    C -->|Walk Command| D[Locomotion Node]
```

## 2. Topics: Asynchronous Streams (Pub/Sub)

Topics are named buses over which nodes exchange messages. This is a **Publish-Subscribe** model.

- **Publisher**: A node that sends data (e.g., Camera).
- **Subscriber**: A node that wants to receive that data (e.g., Perception).
- **One-to-Many**: One camera topic can be assigned to a recording node, a display node, and a detection node simultaneously.

:::info
Topics are for **Streaming Data** (Sensor readings, continuous velocity commands). They are *Fire-and-Forget*.
:::

### Common CLI Commands
```bash
# List all active topics
ros2 topic list

# See data flowing on a topic
ros2 topic echo /camera/image_raw

# See who is publishing/subscribing to a topic
ros2 topic info /camera/image_raw
```

## 3. Services: Synchronous Requests (Client/Server)

Sometimes you need a reply. You don't "stream" a request to pick up a cup; you ask for it and wait for confirmation. This is a **Service**.

- **Client**: Sends a request (e.g., "Calibrate Sensors").
- **Server**: Performs the action and sends a response (e.g., "Calibration Complete").

:::warning
Services are **Blocking**. The client waits until the server responds. Do not use services for high-frequency data like motor feedback.
:::

### Comparison

| Feature | Topics | Services |
| :--- | :--- | :--- |
| **Pattern** | Publish / Subscribe | Client / Server |
| **Flow** | One-way (Streaming) | Two-way (Request/Response) |
| **Timing** | Asynchronous | Synchronous |
| **Use Case** | LiDAR data, Video feeds, Joint states | Triggering a behavior, Setting parameters |
