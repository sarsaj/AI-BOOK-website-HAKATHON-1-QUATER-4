---
sidebar_position: 4
title: Simulating Sensors
---

# Simulating Sensors

A robot without sensors is a statue. We need to simulate the "Eyes" (Camera/LiDAR) and "Inner Ear" (IMU) of our digital twin.

In ROS 2/Gazebo, we add sensors via **Plugins** inside the URDF.

## 1. LiDAR (Laser Scan)

LiDAR provides a 2D slice of distance measurements, crucial for navigation (SLAM).

```xml
<gazebo reference="lidar_link">
  <sensor name="lidar" type="ray">
    <pose>0 0 0 0 0 0</pose>
    <visualize>true</visualize>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>360</samples>
          <resolution>1</resolution>
          <min_angle>-3.14159</min_angle>
          <max_angle>3.14159</max_angle>
        </horizontal>
      </scan>
      <range>
        <min>0.10</min>
        <max>10.0</max>
      </range>
    </ray>
    <plugin name="laser_controller" filename="libgazebo_ros_ray_sensor.so">
      <ros>
        <argument>~/out:=scan</argument>
      </ros>
      <output_type>sensor_msgs/LaserScan</output_type>
    </plugin>
  </sensor>
</gazebo>
```

## 2. Depth Camera (RGB-D)

Simulates a RealSense or Kinect camera.

```xml
<gazebo reference="camera_link">
  <sensor name="camera" type="depth">
    <visualize>true</visualize>
    <update_rate>30</update_rate>
    <camera>
      <horizontal_fov>1.047</horizontal_fov>
      <image>
        <width>640</width>
        <height>480</height>
      </image>
    </camera>
    <plugin name="camera_controller" filename="libgazebo_ros_camera.so">
      <frame_name>camera_link_optical</frame_name>
    </plugin>
  </sensor>
</gazebo>
```

## 3. IMU (Inertial Measurement Unit)

Essential for balance. It measures linear acceleration (gravity) and angular velocity.

```xml
<gazebo reference="base_link">
  <sensor name="imu_sensor" type="imu">
    <plugin filename="libgazebo_ros_imu_sensor.so" name="imu_plugin">
      <ros>
        <remapping>~/out:=imu</remapping>
      </ros>
      <initial_orientation_as_reference>false</initial_orientation_as_reference>
    </plugin>
  </sensor>
</gazebo>
```

:::warning
**Drift Simulation**: Advanced Gazebo plugins can simulate Gaussian noise and bias drift to make the challenge harder and more realistic for your Kalman Filters.
:::
