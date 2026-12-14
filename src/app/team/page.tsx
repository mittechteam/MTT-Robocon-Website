"use client";
import React, { Suspense, useEffect, useState } from "react";
import Teams from "./teams";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from "next/navigation";

export const dynamic = "force-dynamic";

const cards = [
  {
    description: "Faculty Mentor👨🏻‍🏫",
    title: "Prof Dr Saket Yeolekar",
    src: "/team/SRY.jpg",
    ctaLink: "https://www.linkedin.com/in/dr-saket-yeolekar-8137791b1/",
    content: () => {
      return (
        <p>
          Prof. Dr. Saket Yeolekar is an esteemed faculty mentor, bringing years
          of expertise to guide and inspire students. Known for his insightful
          research contributions and dedication to academic excellence, Dr.
          Yeolekar fosters a learning environment that encourages innovation and
          critical thinking. His mentorship empowers students to explore
          cutting-edge technologies and develop practical skills essential for
          success in the field.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Jayesh Sangave",
    src: "/team/Jayesh S.jpg",
    ctaLink:
      "https://www.linkedin.com/in/jayesh-sangave-3643992a2/",
    content: () => {
      return (
        <p>
          Jayesh Sangave is an integral member of the MIT Tech Team&apos;s
          Controls Department, having joined in August 2023. A BTech CSE
          student, he has a solid foundation in microcontrollers and embedded
          systems, contributing to both technical and operational aspects,
          including finance and management (F&amp;M) for the club. Currently
          expanding his skill set in computer vision and ROS2, Jayesh is
          involved in various tech and non-tech initiatives, ensuring the
          team&apos;s smooth functioning. Alongside his passion for robotics and
          automation, he has a strong interest in game development, bringing a
          versatile approach to his role in the team.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Avnish Deshmukh",
    src: "/team/VIN_0376.JPG",
    ctaLink: "https://www.linkedin.com/in/avnish-deshmukh/",
    content: () => {
      return (
        <p>
          Avnish Deshmukh is a robotics enthusiast passionate about
          electronics, coding, and mechanical design. Know more about him at{" "}
          <a
            href="https://avnish2105.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline hover:text-blue-300"
          >
            avnish2105.github.io
          </a>
          .
        </p>
      );
    },
  },
  {
    description: "Vice-Captain👨‍✈️ - Circuits",
    title: "Om Gunjal",
    src: "/team/OM_GUNJAL.jpg",
    ctaLink: "https://www.linkedin.com/in/om-gunjal-77b035255/",
    content: () => {
      return (
        <p>
          Om Gunjal focuses on embedded systems and circuit design in the
          circuits department. In addition to his technical role, he manages the
          team’s finances and oversees non-technical operations, fostering
          collaboration among team members. His contributions play a vital role
          in ensuring the team remains on track to achieve its goals.
        </p>
      );
    },
  },
  {
    description: "Captain🧑‍✈️ - Controls",
    title: "Harsh Chourasia",
    src: "/team/Harsh C.jpg",
    ctaLink: "https://www.linkedin.com/in/harsh-chourasia-608889281?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    content: () => {
      return (
        <p>
          A Computer Science student, he is a skilled ROS developer with a
          solid foundation in autonomous robotics and embedded systems. As a
          member of the MIT Tech Team, he has played a crucial role in
          developing and deploying advanced robotic solutions, demonstrating
          expertise in ROS2, real-time navigation, and control interfaces. He
          also serves as the project and timeline manager for the team.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Rishit Darwade",
    src: "/team/Rishit D.jpg",
    ctaLink: "http://linkedin.com/in/rishit-darwade-64250229a",
    content: () => {
      return (
        <p>
          Rishit Darwade is a member of the control branch, specializing in
          embedded systems with practical experience in microcontrollers and
          hardware integration. His keen interest in electronics, mechanics, and
          programming robots drives his approach to robotics. Currently, he is
          advancing his robotics knowledge by mastering core concepts in ROS2,
          with a focus on developing autonomous systems. This expertise makes
          him an integral part of the team.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Amruta Panda",
    src: "/team/Amruta P.jpg",
    ctaLink: "https://www.linkedin.com/in/amruta-panda-700128288/",
    content: () => {
      return (
        <p>
          Contributing to tech innovation at MIT Tech Team by specializing in
          embedded systems and ROS integration, Amruta Panda values
          collaboration, creativity, and continuous learning. Currently pursuing
          her ECE(AI/ML) degree, she has created standout projects like a
          GPS-enabled IoT SOS system and an RFID keypad home security solution.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Danish Tapia",
    src: "/team/Danish T.JPG",
    ctaLink: "https://www.linkedin.com/in/danish-tapia/",
    content: () => {
      return (
        <p>
          Danish Tapia is a member of the control branch at MTT, currently
          working with ROS2. He mentors upcoming talent in robotics and served
          as the operator in 2024. He has worked on projects such as creating a
          custom Omni Pure Pursuit Controller for ROS2, developing a Micromouse
          navigation algorithm, and Research on Wheeled Odometry.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Jayesh Sangave",
    src: "/team/Jayesh S.jpg",
    ctaLink: "https://www.linkedin.com/in/jayesh-sangave-3643992a2/",
    content: () => {
      return (
        <p>
          Jayesh Sangave is an integral member of the MIT Tech Team&apos;s
          Controls Department, having joined in August 2023. A second-year BTech
          CSE student, he has a solid foundation in microcontrollers and
          embedded systems, contributing to both technical and operational
          aspects, including finance and management (F&M) for the club.
          Currently expanding his skill set in computer vision and ROS2, Jayesh
          is involved in various tech and non-tech initiatives, ensuring the
          team&apos;s smooth functioning. Alongside his passion for robotics and
          automation, he has a strong interest in game development, bringing a
          versatile approach to his role in the team.
        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Samyak Kharat",
    src: "/team/Samyak k .jpg",
    ctaLink: "https://www.linkedin.com/in/samyak-kharat-06a056250/",
    content: () => {
      return (
        <p>
          Samyak Kharat is a skilled ROS developer with a strong foundation in
          autonomous robotics and embedded systems. A member of the MIT Tech
          Team, he has played a crucial role in developing and deploying
          advanced robotic solutions, showcasing expertise in ROS2, real-time
          navigation, and control. His work includes integrating computer vision
          for object detection and tracking, contributing to the team&apos;s
          competitive edge.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Hrishikesh Ghogle",
    src: "/team/Hrishikesh.jpg",
    ctaLink: "https://www.linkedin.com/in/hrishikesh-ghogle-1b8602247/",
    content: () => {
      return (
        <p>
          Hrishikesh Ghogle is an embedded circuit designer at MIT Tech Team,
          specializing in PCB design and embedded firmware. With a strong
          foundation in STM32 systems, Hrishikesh has developed custom PCBs,
          including an odometry system, and has extensive experience in
          communication protocols and embedded electronics.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Sourabh Bhosale",
    src: "/team/SOURABH_BHOSALE.jpg",
    ctaLink: "https://www.linkedin.com/in/sourabh-bhosale-b13ab61a7/",
    content: () => {
      return (
        <p>
          Sourabh Bhosale is an embedded circuits developer, bringing expertise
          in embedded systems development, PCB designing, robotics systems, and
          automation. His technical skills contribute to high-quality outputs
          and advancements in the team’s projects. Sourabh’s dedication and
          precision play a key role in driving the team&apos;s success, ensuring
          smooth progress and effective collaboration.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Aditya Naik",
    src: "/team/ADITYA_NAIK.jpg",
    ctaLink: "https://www.linkedin.com/in/aditya-naik-8b1874281/",
    content: () => {
      return (
        <p>
          Aditya is an embedded systems developer with the MIT Tech Team,
          specializing in PCB design, firmware development, and automation. He
          brings a deep understanding of embedded electronics, communication
          protocols, and robotics systems, combined with extensive experience in
          designing custom PCBs. Aditya&apos;s technical expertise and attention
          to detail contribute significantly to the team&apos;s innovation,
          driving high-quality results and ensuring seamless collaboration and
          progress in advanced projects.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Shravani Pachpute",
    src: "/team/Shravani P.jpg",
    ctaLink: "https://www.linkedin.com/in/shravani-pachpute-6342492a1/",
    content: () => {
      return (
        <p>
          Shravani Pachpute is an embedded circuit designer with the MIT Tech
          Team, specializing in PCB design and firmware development. She brings
          extensive knowledge in creating custom PCBs and demonstrates strong
          proficiency in communication protocols and embedded electronics.
          Shravani&apos;s work reflects her dedication to precision and
          innovation in advanced circuit design.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Rutu Shirke",
    src: "/team/Rutu S.jpg",
    ctaLink: "https://www.linkedin.com/in/rutu-shirke-891b03318/",
    content: () => {
      return (
        <p>
          Rutu Shirke is a Robotics Engineering student with a deep-rooted
          passion for robotics and automation. As a proactive member of the MIT
          Tech Team, she has demonstrated expertise in CAD design and mechanical
          system integration. With hands-on experience in industrial
          manufacturing processes and simulations, Rutu has been pivotal in
          optimizing design frameworks that enhance the functionality and
          reliability of robotic systems. Her practical skills extend to
          utilizing cutting-edge software for 3D modeling and analyzing
          mechanical components, reflecting a blend of theoretical and applied
          knowledge. Driven by a commitment to innovation, Rutu is continually
          honing her technical acumen to contribute effectively to the
          advancement of robotics.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Vishweshwar Patil",
    src: "/team/Vishweshwar.jpg",
    ctaLink: "https://www.linkedin.com/in/vishweshwar-patil-10713824b/",
    content: () => {
      return (
        <p>
          Vishweshwar Patil is an accomplished mechanical engineer with
          expertise in robotic design and industrial automation. As a key member
          of the MIT Tech Team since 2022, he has made substantial contributions
          to robotic prototyping, design, and testing, particularly for Robocon
          competitions. Proficient in CAD design with SolidWorks, Vishweshwar
          has applied his skills to create robust and efficient mechanical
          systems, including a 2-wheeled odometry plane positioning system. His
          solid grasp of automation and precise design principles has been
          instrumental in advancing the team’s engineering projects,
          establishing him as a dependable innovator in the field of robotics
          and mechanical engineering.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "S.Balamurugan",
    src: "/team/Bala.JPG",
    ctaLink: "https://www.linkedin.com/in/s-balamurugan-11598531a/",
    content: () => {
      return (
        <p>
          S. Balamurugan possesses a strong foundation in embedded systems, with hands-on experience in embedded programming using HAL drivers and register-level coding. He actively contributes to both technical and operational aspects of the team, including finance and management (F&M) for the club. In addition to his technical responsibilities, Bala is involved in various non-technical initiatives, ensuring the smooth functioning of the team. With a keen interest in robotics and automation, he brings a reliable and versatile approach to his role within the MIT Tech Team.

        </p>
      );
    },
  },
  {
    description: "Controls",
    title: "Shreeya Suresh",
    src: "/team/Shreeya.JPG",
    ctaLink: "https://www.linkedin.com/in/shreeya-suresh-2b92ab348/",
    content: () => {
      return (
        <p>
          Shreeya is a robotics enthusiast with a strong interest in perception and navigation systems. As a member of the MIT Tech Team, she has previously worked on computer vision and perception, focusing on depth estimation for real-time visual localization. She is familiar with ROS and continues to build her understanding of robotic software frameworks through ongoing learning and experimentation. On the embedded side, Shreeya works with sensors and actuators to implement navigation on STM32 microcontrollers, exploring different navigation algorithms and developing a custom Pure Pursuit implementation on an embedded environment. Driven by curiosity and hands-on learning, she enjoys tackling practical challenges in robotics and autonomous systems.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Kishan Naik",
    src: "/team/Kishan.JPG",
    ctaLink: "https://www.linkedin.com/in/kishan-naik-b40b0632b/",
    content: () => {
      return (
        <p>
          Kishan Naik is an embedded circuit designer at the MIT Tech Team,
          with a primary focus on PCB design and embedded firmware development.
          He has designed and developed a customized STM MCM board,
          demonstrating strong expertise in STM32-based systems and embedded electronics.
          In addition to his strong debugging skills, Kishan has hands-on experience with register-level coding,
          allowing for low-level system control and performance optimization. He also contributes to vendor management,
          playing a key role in coordinating with suppliers and streamlining procurement processes.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Vedant Pawar",
    src: "/team/Vedant.png",
    ctaLink: "https://www.linkedin.com/in/vedantpawar15/",
    content: () => {
      return (
        <p>
          Vedant Pawar serves as the Head of the Non-Technical Team at MTT, leading strategic planning, branding, outreach, sponsorship coordination, and overall team operations beyond the technical domain. He ensures seamless execution of events, communications, and team representation. Alongside his leadership responsibilities, he also contributes as the team’s Video Editor, creatively documenting MTT’s journey and milestones while strengthening its digital presence.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Swapnaja Magarde",
    src: "/team/Swapnaja M.jpg",
    ctaLink: "https://www.linkedin.com/in/swapnaja-magarde-653a98226/",
    content: () => {
      return (
        <p>
          Swapnaja Magarde is a member of MTT&apos;s non-technical team, serving
          as a web-designer.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Harshada Gaikwad",
    src: "/team/Harshada G.jpg",
    ctaLink: "https://www.linkedin.com/in/harshadavilasraogaikwad/",
    content: () => {
      return (
        <p>
          Harshada Gaikwad is a BTech student who works in events management,
          helping with sponsorships and supporting the team at various events
          and workshops.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Manasee Ambhore",
    src: "/team/Manasee.jpg",
    ctaLink: "https://www.linkedin.com/in/manasee-ambhore-87ab65287/",
    content: () => {
      return (
        <p>
          Manasee Ambhore is a BTech student who works in events management,
          providing the team various non-technical support.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Aaditya Patil",
    src: "/team/Aditya P.jpg",
    ctaLink: "https://www.linkedin.com/in/aaditya-patil-300444246/",
    content: () => {
      return (
        <p>
          Aaditya Patil, a robotics engineering student, is skilled in CAD design, mechanical system integration, and industrial manufacturing. As a proactive MIT Tech Team member, he applies hands-on expertise in manufacturing processes, optimizing designs to improve robot&apos;s reliability. Aaditya&apos;s proficiency in 3D modeling and component analysis showcases his practical and theoretical knowledge, demonstrating his dedication to pushing the boundaries of robotics.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Prithviraj Patil",
    src: "/team/Prithviraj-Patil.jpg",
    ctaLink: "https://www.linkedin.com/in/prithviraj-patil-254703250",
    content: () => {
      return (
        <p>
          Prithviraj Patil is a Robotics and Automation graduate and former
          Captain of the MIT Tech Team. As part of the Dynamics Department, he
          contributed to mechanical design, technical development, and robot
          fabrication. Alongside his technical responsibilities, he handled team
          finances, resource management and operational coordination,
          contributing to the team&apos;s overall functioning. His work involved
          taking concepts from CAD design through prototyping, manufacturing and
          assembly. He currently works as a Mechanical Design Engineer in the
          robotics industry.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Rameshwar Patil",
    src: "/team/Rameshwar Patil.jpg",
    ctaLink: "https://www.linkedin.com/in/rameshwar-patil-0000000002/",
    content: () => {
      return (
        <p>
          Rameshwar Patil is a Robotics and Automation Engineering student and
          a former Vice Captain of the MIT Tech Team. He progressed from a
          supportive member honing his skills to a core contributor, actively
          designing, prototyping, and testing robots. As the manual operator at
          Robocon 2023, he demonstrated his capabilities under pressure,
          contributing to AIR2 in 2023. Rameshwar led the team as Vice Captain,
          blending design and programming expertise, which was pivotal in
          securing AIR3 in DD Robocon 2024. Known for his strategic mindset,
          he&apos;s driven to push robotics innovation forward.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Sujal Bafna",
    src: "/team/Sujal B.jpg",
    ctaLink: "https://www.linkedin.com/in/sujal-bafna-884a8722b/",
    content: () => {
      return (
        <p>
          Sujal Bafna is an Electronics and Communication Engineering student
          who has been an active and dedicated member of the club. His role as
          an embedded circuits developer has showcased his expertise in embedded
          systems, PCB design, robotics systems, and automation. Sujal&apos;s
          contributions were instrumental in the team&apos;s achievement of an
          AIR 3 at DD Robocon 2024 competition. Known for his diligence and
          forward-thinking approach, Sujal is driven by a clear vision to
          advance the team&apos;s capabilities, foster innovation, and support
          the growth of robotics and automation.
        </p>
      );
    },
  },
];

const batchOptions = [
  { value: "current", label: "Current Team" },
  { value: "2025-26", label: "2025–26 Team" },
  { value: "2024-25", label: "2024–25 Team" },
] as const;

type BatchValue = "current" | "2024-25" | "2025-26";

const team2025_26Cards: typeof cards = [
  ...cards
    .filter((card) => {
      const removed = new Set([
        "Prithviraj Patil",
        "Rameshwar Patil",
        "Aaditya Patil",
        "Sujal Bafna",
        "Piyusha Patil",
        "Shreeya Suresh",
        "Kishan Naik",
        "S.Balamurugan",
        "Manasee Ambhore",
      ]);
      return !removed.has(card.title);
    })
    .map((card) => {
      if (card.title === "Jayesh Sangave") {
        return {
          ...card,
          description: "Captain🧑‍✈️ - Controls",
          content: () => {
            return (
              <p>
                Jayesh Sangave serves as the Captain of this team and is an
                integral member of the MIT Tech Team&apos;s Controls Department,
                having joined in August 2023. A BTech CSE student, he has a
                solid foundation in microcontrollers and embedded systems,
                contributing to both technical and operational aspects,
                including finance and management (F&amp;M) for the club.
                Currently expanding his skill set in computer vision and ROS2,
                Jayesh is involved in various tech and non-tech initiatives,
                ensuring the team&apos;s smooth functioning. Alongside his
                passion for robotics and automation, he has a strong interest in
                game development, bringing a versatile approach to his role in
                the team.
              </p>
            );
          },
        };
      }
      if (card.title === "Om Gunjal") {
        return {
          ...card,
          description: "Circuits",
          content: () => {
            return (
              <p>
                Om Gunjal focuses on embedded systems and circuit design in
                the circuits department. In addition to his technical role, he
                manages the team’s finances and oversees non-technical
                operations, fostering collaboration among team members. His
                contributions play a vital role in ensuring the team remains
                on track to achieve its goals.
              </p>
            );
          },
        };
      }
      if (card.title === "Harsh Chourasia") {
        return {
          ...card,
          description: "Controls",
          content: () => {
            return (
              <p>
                A Computer Science student, he is a skilled ROS developer with a
                solid foundation in autonomous robotics and embedded systems. As
                a member of the MIT Tech Team, he has played a crucial role in
                developing and deploying advanced robotic solutions,
                demonstrating expertise in ROS2, real-time navigation, and
                control interfaces. He also contributes as a project and
                timeline manager for the team.
              </p>
            );
          },
        };
      }
      return card;
    }),
  {
    description: "Controls",
    title: "Shreeya Suresh",
    src: "/team/Shreeya.JPG",
    ctaLink: "https://www.linkedin.com/in/shreeya-suresh-2b92ab348/",
    content: () => {
      return (
        <p>
          Shreeya is a robotics enthusiast with a strong interest in
          perception and navigation systems. As a member of the MIT Tech Team,
          she has previously worked on computer vision and perception,
          focusing on depth estimation for real-time visual localization. She
          is familiar with ROS and continues to build her understanding of
          robotic software frameworks through ongoing learning and
          experimentation. On the embedded side, Shreeya works with sensors
          and actuators to implement navigation on STM32 microcontrollers,
          exploring different navigation algorithms and developing a custom
          Pure Pursuit implementation on an embedded environment.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Kishan Naik",
    src: "/team/Kishan.JPG",
    ctaLink: "https://www.linkedin.com/in/kishan-naik-b40b0632b/",
    content: () => {
      return (
        <p>
          Kishan Naik is an embedded circuit designer at the MIT Tech Team,
          with a primary focus on PCB design and embedded firmware
          development. He has designed and developed a customized STM MCM
          board, demonstrating strong expertise in STM32-based systems and
          embedded electronics. In addition to his strong debugging skills,
          Kishan has hands-on experience with register-level coding, allowing
          for low-level system control and performance optimization. He also
          contributes to vendor management, playing a key role in coordinating
          with suppliers and streamlining procurement processes.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Manasee Ambhore",
    src: "/team/Manasee.jpg",
    ctaLink: "https://www.linkedin.com/in/manasee-ambhore-87ab65287/",
    content: () => {
      return (
        <p>
          Manasee Ambhore is a BTech student who works in events management,
          providing the team various non-technical support.
        </p>
      );
    },
  },
  {
    description: "Mech",
    title: "Harsh Gaharwar",
    src: "/team/Harsh G.JPG",
    ctaLink: "https://www.linkedin.com/in/harsh-gaharwar-07b6613aa/",
    content: () => {
      return (
        <p>
          A member in the Dynamics domain specializing in mobile robotics and
          mechanical engineering. His expertise spans robot dynamics,
          SolidWorks, CAD design, rapid prototyping, metal fabrication, and
          design for manufacturing.
        </p>
      );
    },
  },
  {
    description: "Circuits",
    title: "Sumeet Kulkarni",
    src: "/team/Sumeet.JPG",
    ctaLink: "https://www.linkedin.com/in/sumeet-kulkarni-645241386/",
    content: () => {
      return (
        <p>
          A member of the Circuits team focused on embedded hardware and power
          electronics. He brings hands-on experience in PCB and circuit design,
          microcontrollers (STM32/ESP32), motor control (ODrive/VESC), sensor
          interfacing and fusion, signal conditioning, communication protocols
          (CAN/UART/I2C/SPI), real-time systems, and EDA/simulation tools
          (MATLAB, Altium, Eagle).
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Rameshwar Swami",
    src: "/team/Rameshwar S.jpg",
    ctaLink: "https://www.linkedin.com/in/rameshwar-swami/",
    content: () => {
      return (
        <p>
          A B.Tech student in Electrical and Computer Engineering. He is
          involved in developing, maintaining, and optimizing the team&apos;s
          official website, ensuring its performance, reliability, and smooth
          deployment. With hands-on experience in web development, cloud
          infrastructure, and automation, he focuses on strengthening the
          team&apos;s digital presence and technical capabilities. Alongside his
          technical contributions, he actively participates in team management,
          logistics, and cross-functional coordination, ensuring the smooth
          execution of various team activities and competitions.
        </p>
      );
    },
  },
  {
    description: "Non-Tech",
    title: "Arjun Kulkarni",
    src: "/team/Arjun.JPG",
    ctaLink: "https://www.linkedin.com/in/arjunkulkarni0208/",
    content: () => {
      return (
        <p>
          A member in the Non-Tech domain with a strong interdisciplinary
          technical background. His skill set bridges hardware, software, and
          security - including PCB and digital circuit design, Raspberry Pi,
          ESP32, sensor interfacing, ROS2, C and Python programming, networking,
          virtual machines, local LLMs, cybersecurity, and ethical hacking. Know
          more about him at{" "}
          <a
            href="https://arjunkulkarni0208.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline hover:text-blue-300"
          >
            arjunkulkarni0208.github.io
          </a>
          .
        </p>
      );
    },
  },
];

const uniqByTitle = (arr: typeof cards) => {
  const s = new Set<string>();
  return arr.filter((c) => {
    if (s.has(c.title)) return false;
    s.add(c.title);
    return true;
  });
};

const reorderByTitles = (list: typeof cards, orderedTitles: string[]) => {
  const uniqueList = uniqByTitle(list);
  const byTitle = new Map(uniqueList.map((c) => [c.title, c]));
  const orderedSet = new Set(orderedTitles);
  const queue = orderedTitles
    .map((t) => byTitle.get(t))
    .filter((c): c is (typeof cards)[number] => Boolean(c));
  let idx = 0;
  return uniqueList.map((c) => (orderedSet.has(c.title) ? queue[idx++] : c));
};

const currentTeamRemoved = new Set([
  "Harsh Chourasia",
  "Rishit Darwade",
  "Danish Tapia",
  "Om Gunjal",
  "Hrishikesh Ghogle",
  "Sourabh Bhosale",
  "Aditya Naik",
  "Rutu Shirke",
  "Swapnaja Magarde",
  "Harshada Gaikwad",
  "Manasee Ambhore",
]);

const currentTeamCards: typeof cards = reorderByTitles(
  [
    ...team2025_26Cards
      .filter((card) => !currentTeamRemoved.has(card.title))
      .map((card) => {
        if (card.title === "Shreeya Suresh") {
          return { ...card, description: "Co-Head - Controls" };
        }
        if (card.title === "Kishan Naik") {
          return { ...card, description: "Co-Head - Circuits" };
        }
        if (card.title === "Jayesh Sangave") {
          return {
            ...card,
            description: "Controls",
            content: () => {
              return (
                <p>
                  Jayesh Sangave is an integral member of the MIT Tech
                  Team&apos;s Controls Department, having joined in August 2023.
                  A BTech CSE student, he has a solid foundation in
                  microcontrollers and embedded systems, contributing to both
                  technical and operational aspects, including finance and
                  management (F&amp;M) for the club. Currently expanding his
                  skill set in computer vision and ROS2, Jayesh is involved in
                  various tech and non-tech initiatives, ensuring the
                  team&apos;s smooth functioning. Alongside his passion for
                  robotics and automation, he has a strong interest in game
                  development, bringing a versatile approach to his role in the
                  team.
                </p>
              );
            },
          };
        }
        if (card.title === "Avnish Deshmukh") {
          return {
            ...card,
            description: "Controls",
            content: () => {
              return (
                <p>
                  Avnish Deshmukh is a robotics enthusiast passionate about
                  electronics, coding, and mechanical design. Know more about
                  him at{" "}
                  <a
                    href="https://avnish2105.github.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline hover:text-blue-300"
                  >
                    avnish2105.github.io
                  </a>
                  .
                </p>
              );
            },
          };
        }
        return card;
      }),
    {
      description: "Non-Tech",
      title: "S. Balamurugan",
      src: "/team/Bala.JPG",
      ctaLink: "https://www.linkedin.com/in/s-balamurugan-11598531a/",
      content: () => {
        return (
          <p>
            S. Balamurugan possesses a strong foundation in embedded systems,
            with hands-on experience in embedded programming using HAL drivers
            and register-level coding. He actively contributes to operational
            and non-technical aspects of the team, including finance and
            management (F&amp;M) for the club, ensuring the smooth functioning
            of the team.
          </p>
        );
      },
    },
  ],
  ["Vedant Pawar", "Rameshwar Swami", "S. Balamurugan", "Arjun Kulkarni"]
);

const batchCards: Record<BatchValue, typeof cards> = {
  "2024-25": [
    [
      "Danish Tapia",
      "Rishit Darwade",
      "Avnish Deshmukh",
      "Samyak Kharat",
      "Jayesh Sangave",
      "Amruta Panda",
    ],
    [
      "Sujal Bafna",
      "Hrishikesh Ghogle",
      "Sourabh Bhosale",
      "Aditya Naik",
      "Shravani Pachpute",
    ],
    [
      "Prithviraj Patil",
      "Rameshwar Patil",
      "Rutu Shirke",
      "Vishweshwar Patil",
      "Aaditya Patil",
    ],
    ["Swapnaja Magarde", "Vedant Pawar", "Harshada Gaikwad"],
  ].reduce(
    (acc, order) => reorderByTitles(acc, order),
    cards.filter(
      (c) =>
        !new Set([
          "Kishan Naik",
          "Manasee Ambhore",
          "S.Balamurugan",
          "Shreeya Suresh",
        ]).has(c.title)
    )
  ),
  "2025-26": [
    [
      "Harsh Chourasia",
      "Danish Tapia",
      "Rishit Darwade",
      "Avnish Deshmukh",
      "Samyak Kharat",
      "Amruta Panda",
      "Shreeya Suresh",
    ],
    ["Rutu Shirke", "Vishweshwar Patil", "Harsh Gaharwar"],
    [
      "Swapnaja Magarde",
      "Vedant Pawar",
      "Rameshwar Swami",
      "Harshada Gaikwad",
      "Manasee Ambhore",
      "Arjun Kulkarni",
    ],
  ].reduce((acc, order) => reorderByTitles(acc, order), team2025_26Cards),
  current: reorderByTitles(currentTeamCards, [
    "Avnish Deshmukh",
    "Samyak Kharat",
    "Jayesh Sangave",
    "Amruta Panda",
  ]),
};

const TeamPageContent = () => {
  const searchParams = useSearchParams();
  const [selectedBatch, setSelectedBatch] = useState<BatchValue>("current");

  useEffect(() => {
    const batch = searchParams.get("team");
    if (batch === "2024-25" || batch === "current" || batch === "2025-26") {
      setSelectedBatch(batch as BatchValue);
    } else if (!batch) {
      setSelectedBatch("current");
    }
  }, [searchParams]);

  const currentCards = uniqByTitle(batchCards[selectedBatch]);

  return (
    <div className="max-w-7xl mx-auto py-32 px-4 md:px-8 lg:px-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-4xl lg:text-5xl font-semibold mb-4 text-[#c73808]">
            Meet Our Team 👏
          </h2>
          <p className="text-white dark:text-neutral-300 text-sm md:text-base max-w-2xl text-justify">
            Our team is a group of dedicated individuals who are passionate about
            their work.
          </p>
        </div>
        <div className="w-full md:w-64">
          <Select
            value={selectedBatch}
            onValueChange={(value) => setSelectedBatch(value as BatchValue)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select team" />
            </SelectTrigger>
            <SelectContent>
              {batchOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {currentCards.length > 0 ? (
        <Teams key={selectedBatch} cards={currentCards} />
      ) : (
        <div className="mt-16 text-white dark:text-neutral-300 text-sm md:text-base">
          Team details for the selected batch will be added soon.
        </div>
      )}
    </div>
  );
};

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto py-32 px-4 md:px-8 lg:px-10 text-white dark:text-neutral-300">
          Loading team...
        </div>
      }
    >
      <TeamPageContent />
    </Suspense>
  );
};

export default Page;
