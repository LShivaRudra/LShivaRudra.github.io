---
title: "Teaching a humanoid to install insulation"
summary: "At the Construction Robotics Hackathon at RWTH Aachen, we collected demonstrations on a Unitree G1, trained an ACT policy, and left with more to test back in Bonn."
date: '2026-12-16'
tags:
  - Robotic Manipulation
  - Imitation Learning
  - Hackathon
image:
  filename: featured.jpg
  preview_only: true
  focal_point: Center
---

{{< aachen-cover >}}

A batt of insulation looks like an easy thing to push into a frame. Then one corner catches on the timber. Press on that corner and the rest of the batt shifts. For a robot, where to put its hands depends on how the material moved the last time it touched it.

That was our challenge at the [Construction Robotics Hackathon 2026](https://www.ctrl-rwth.de/events/ctrl-hackathon-2026), held at RWTH Aachen's CTRL Lab from 27 to 29 November. Our team worked on *Insulate the Wall*, a challenge from Bien-Zenker and Hanse Haus. The full task was to pick up a soft insulation batt, place it over a timber cavity, and seat it without leaving gaps along the rim. We focused on the last part, using the palms of a Unitree G1 to slide, align, and press the batt into place.

## Eight demonstrations and a first policy

We used a Meta Quest 3 to teleoperate the G1, with the robot's head camera giving the operator a view of the batt and frame. We recorded that view alongside measured joint positions and commanded arm and hand positions. Eight teleoperated push episodes gave us a small dataset to train an Action Chunking Transformer (ACT) policy with LeRobot. We also recorded a pull-back maneuver to explore how the robot could reposition the batt when it needed a correction.

{{< project-figure src="teleoperation.png" alt="An operator wearing a VR headset controls a Unitree G1 beside a timber insulation frame." caption="Collecting demonstrations with the G1 and Meta Quest 3 at the hackathon." >}}

We also wanted a way to judge the fit after a push. Our external RGB-D scoring prototype measured how much of the cavity was covered, the largest edge gap, and how flush the insulation sat with the timber. We planned to use those measurements to decide where to press again.

| Fit check | Evaluation target |
| --- | --- |
| Cavity coverage | At least 95% |
| Largest gap along the rim | At most 10 mm |
| Mean height relative to the timber | Within ±15 mm |

## Watch the demo {#g1-demo}

{{< project-video src="g1-demo.mp4" poster="demo-poster.jpg" autoplay="false" label="G1 wall insulation hackathon demo" caption="The hackathon video shows VR teleoperation, the recorded demonstrations, ACT training, and a short rollout on the G1." >}}

## What we ran out of time for

The weekend didn't go as well as we'd hoped. Three teams shared one G1, and with the time we had, we got through demonstration collection and policy training but couldn't run enough hardware trials to tell whether the result would hold up. The video shows a short rollout. We still needed repeated trials with different starting positions, a check of the final fit, and time to connect the scoring to corrective actions.

## Back to the G1 in Bonn

We plan to continue on the Unitree G1 at the University of Bonn. A first step is to revisit the same slide-and-seat task and see how it behaves when we change the starting position or let an edge catch. From there, we'd like to collect demonstrations for more tasks with soft, deformable objects, including picking them up and placing them. The question we brought home from Aachen is how the robot can tell what changed after contact and use that information to decide what to do next.

I worked with [Varun Teja Kondra](https://www.linkedin.com/in/varun-teja-988359142/), [Tanay Ranjan](https://tanayranjan.github.io/), and [Ameed Nazhurudeen Sheikh Ali](https://www.linkedin.com/in/ameed-robotics/). Thanks to CTRL for organizing the hackathon and to Bien-Zenker and Hanse Haus for the challenge.
