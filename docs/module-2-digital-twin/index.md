---
sidebar_position: 1
title: Introduction to Digital Twins
---

# The Digital Twin

Training a robot in the real world is slow, dangerous, and expensive. If a bipedal robot usually takes 10,000 falls to learn to walk, you simply cannot do that with physical hardware without breaking it.

Enter the **Digital Twin**: a virtual replica of your robot and its environment.

## The Sim2Real Gap

The "Sim2Real" gap refers to the difference in performance between a policy trained in simulation and its deployment on real hardware.
- **Perfect Physics**: Simulators can be "too perfect" (no friction variation, perfect motor response).
- **Sensor Noise**: Real cameras have blur, real IMUs has drift. Simulators are often cleaner.
- **Visual Fidelity**: A robot trained on cartoon-like textures might fail in the real world (lighting changes, shadows).

## Our Strategy: Hybrid Simulation

We use two simulators to cover all bases:

1.  **Gazebo (Physics-First)**: Excellent for dynamics, collisions, and lower-level control logic (Checking if the robot falls over).
2.  **Unity (Visual-First)**: Excellent for photorealism, ray-tracing, and complex human environments (Checking if the robot can identify a transparent glass cup).

## The Workflow

1.  **Define Body**: Create URDF (Module 1).
2.  **Simulate Physics**: Spawn in Gazebo to test balance.
3.  **Simulate Vision**: Spawn in Unity to test perception.
4.  **Deploy**: Transfer the brain to the physical robot.
