# Week 06-07: URDF and SDF for Robot Description

This section focuses on Universal Robot Description Format (URDF) and Simulation Description Format (SDF), which are XML-based file formats used to describe robots and their environments in ROS and Gazebo.

## URDF (Unified Robot Description Format):

- **Purpose**: Describing the kinematic and dynamic properties of a robot.
- **Structure**: Links (rigid bodies) and Joints (connections between links).
- **Visual and Collision Models**: Defining the robot's appearance and physical interaction properties.
- **Transmissions**: Connecting joints to actuators.
- **ROS Integration**: Using URDF with ROS tools for robot visualization (RViz) and control.

## SDF (Simulation Description Format):

- **Purpose**: Describing robots, static objects, and environments in Gazebo.
- **Superset of URDF**: Can describe more elements, including environmental physics, lights, and sensors.
- **World Files**: Defining entire simulation scenarios.

## Practical Application:

- Creating a Simple URDF Model for a Robot Arm
- Converting URDF to SDF for Gazebo Simulation
- Using Xacro for Modular URDF Descriptions
- Best Practices for Robot Modeling