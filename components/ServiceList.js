"use client";

import ServiceItem from "./ServiceItem";

export default function ServiceList({ children }) {
  const services = [
    "Web Development",
    "Mobile App Development",
    "Consulting Service",
    "Digital Marketing",
  ];

  return (
    <>
      <h3>All Services List</h3>
      <ul>
        {services.map((service) => (
          <ServiceItem key={service} serviceName={service} />
        ))}
      </ul>
    </>
  );
}
