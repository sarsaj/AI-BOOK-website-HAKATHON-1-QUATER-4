---
sidebar_position: 4
title: Robot Body (URDF)
---

# Robot Body: Understanding URDF

Before a robot can move, it must know what it *is*. How long are its arms? Where are the wheels attached? This is defined in the **Unified Robot Description Format (URDF)**.

## The Anatomy of a URDF

URDF is an XML format that describes a robot as a tree of **Links** connected by **Joints**.

### 1. Links
A Link is a rigid body part (e.g., a forearm, a wheel, a chassis).
It has:
- **Visual**: What it looks like (mesh or shape).
- **Collision**: Simplified shape for physics engines (to calculate bumping into things).
- **Inertial**: Mass and center of gravity (for physics simulation).

### 2. Joints
A Joint connects two links and defines how they move relative to each other.
Types of joints:
- **Fixed**: Rigidly attached (e.g., camera on a tripod).
- **Revolute**: Hinge joint with limits (e.g., an elbow).
- **Continuous**: Hinge joint without limits (e.g., a wheel).
- **Prismatic**: Sliding joint (e.g., a drawer or elevator).

## Example: A Simple Humanoid Leg

Here is a simplified URDF snippet connecting a "hip" to an "upper_leg".

```xml
<robot name="simple_humanoid">

  <!-- The Hip Link (Base) -->
  <link name="hip">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="white">
        <color rgba="1 1 1 1"/>
      </material>
    </visual>
  </link>

  <!-- The Upper Leg Link -->
  <link name="upper_leg">
    <visual>
      <geometry>
        <cylinder length="0.5" radius="0.05"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
  </link>

  <!-- The Joint Connecting Them -->
  <joint name="hip_joint" type="revolute">
    <parent link="hip"/>
    <child link="upper_leg"/>
    <origin xyz="0 0 -0.1"/>
    <axis xyz="0 1 0"/> <!-- Rotates around Y axis -->
    <limit lower="-1.57" upper="1.57" effort="10.0" velocity="1.0"/>
  </joint>

</robot>
```

## Importance for Simulation

We will use this URDF file in **Module 2** to spawn our robot in Gazebo (the physical simulator) and Unity. If the URDF is wrong (e.g., limits are impossible), the simulation will "explode" or the robot will behave erratically.

:::tip
Always visualize your URDF using `rviz2` or a web visualizer before trying to simulate physics!
:::
