---
sidebar_position: 1
title: Introduction to NVIDIA Isaac
---

# The AI-Robot Brain

If ROS 2 is the nervous system, and Gazebo/Unity are the playgrounds, then **NVIDIA Isaac™** is the gym where the brain gets swole.

The Isaac ecosystem is NVIDIA's answer to the "Embodied AI" problem. It consists of two main pillars:
1.  **Isaac Sim**: A photorealistic simulator built on Omniverse.
2.  **Isaac ROS**: A collection of hardware-accelerated ROS 2 packages.

## Isaac Sim vs. Gazebo

Why do we need another simulator?
- **Gazebo**: CPU-based physics. Great for checking if wheels turn.
- **Isaac Sim**: GPU-based physics + Ray-Tracing. Great for training a camera to recognize a "Glossy Red Apple" vs a "Matte Red Ball".

## The Concept of USD (Universal Scene Description)

Isaac Sim uses **USD**, a file format invented by Pixar.
- **Layering**: You can have a `robot_base.usd` and layer a `robot_sensors.usd` on top without modifying the base file.
- **Non-Destructive Editing**: Perfect for collaborating on complex robot assets.

## The Hardware Requirement

:::danger Hardware Requirement
To run Isaac Sim effectively, you need an **NVIDIA RTX GPU** (RTX 2070 or higher recommended). Without it, the ray-tracing features and CUDA acceleration will not work.
:::

For this book, we assume you either have a powerful workstation or are using a cloud instance (like AWS EC2 g4dn).
