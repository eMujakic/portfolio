"use client";

import React from "react";
import { motion } from "framer-motion";
import { containerVariants } from "@/lib/utils";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-[80vh] flex items-center justify-center py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={containerVariants}
      >
        <div className="max-w-5xl mx-auto px-4 text-center md:text-left">
          <h2 className="section-heading">Featured Projects</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="p-6 rounded-xl border border-white/10 hover:-translate-y-1
                     hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all bg-[#0f0f0f]"
            >
              <h3 className="text-xl font-bold mb-2">
                STM32F407 Driver Suite
              </h3>
              <p className="text-gray-400 mb-4 md:text-lg">
                Developed register-level GPIO, SPI, I2C, USART, NVIC, and RCC drivers for the STM32F407
                (ARM Cortex-M4) microcontroller in bare-metal C, without vendor HAL libraries. Implemented blocking and interrupt-driven communication for SPI, I2C, and USART, GPIO
                external interrupts via EXTI, and application callbacks for transfer completion and error
                event notification.

              </p>
              <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                {[
                  "STM32",
                  "C",
                  "Embedded Systems",
                  "Bare-Metal",
                  "Driver Development",
                  "ARM Cortex-M",
                  "Interrupts",
                  "Logic Analyzer",
                  "Datasheet Interpretation",
                ].map((tech, key) => (
                  <span key={key} className="tech-icon">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/eMujakic/stm32f407-drivers"
                  target="_blank"
                  className="text-blue-400 hover:text-blue-200 transition-colors my-4 mx-auto md:mx-0"
                >
                  View Project ➡
                </a>
              </div>
            </div>
            <div
              className="p-6 rounded-xl border border-white/10 hover:-translate-y-1
                     hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all bg-[#0f0f0f]"
            >
              <h3 className="text-xl font-bold mb-2">
                Temperature and Humidity Monitoring System{" "}
              </h3>
              <p className="text-gray-400 mb-4 md:text-lg">
                A comprehensive Internet of Things (IoT) solution that monitors
                temperature and humidity levels. Utilizes an ESP32 device to
                collect data from sensors and transmit it to a web application.
                The ESP32's Wi-Fi capabilities enable it to collect data from the
                sensors and transmit it to a backend server.
                A user-friendly interface was created to display real-time
                environmental metrics, making it easy for users to access the
                information.
              </p>
              <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                {[
                  "C++",
                  "ESP32",
                  'Sensor Interfacing',
                  'Power Management',
                  "React",
                  "Node.js",
                  "AWS Amplify",
                  "EC2",
                  "TypeScript",
                  "Recharts",
                ].map((tech, key) => (
                  <span key={key} className="tech-icon">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="/weather"
                  className="text-blue-400 hover:text-blue-200 transition-colors my-4 mx-auto md:mx-0"
                >
                  View Project ➡
                </a>
              </div>
            </div>
            <div
              className="p-6 rounded-xl border border-white/10 hover:-translate-y-1
                     hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all bg-[#0f0f0f]"
            >
              <h3 className="text-xl font-bold mb-2">
                3.3V/5V Power Supply{" "}
              </h3>
              <p className="text-gray-400 mb-4 md:text-lg">
                A custom breadboard switching power supply with 5V and 3.3V regulated outputs. 
                Includes features such as a TVS to suppress transient voltage spikes,
                a power mux to select inputs, provide overvoltage protection, and limit inrush current,
                as well as a 6-12V DC input and a USB-C power input.
              </p>
              <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                {[
                  "Electrical Engineering",
                  "Circuit Design",
                  "PCB Design & Layout",
                  "Power Electronics",
                  'KiCad',
                  "EMI/EMC Design",
                  "Computer Architecture"
                ].map((tech, key) => (
                  <span key={key} className="tech-icon">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/eMujakic/Breadboard_PSU/"
                  target="_blank"
                  className="text-blue-400 hover:text-blue-200 transition-colors my-4 mx-auto md:mx-0"
                >
                  View Project ➡
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
