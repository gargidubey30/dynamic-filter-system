// src/data/generateEmployees.ts

import type{ Employee } from "../types/employee"

const departments = ["Engineering", "HR", "Sales", "Marketing"]
const roles = ["Developer", "Manager", "Analyst", "Designer"]
const cities = ["New York", "San Francisco", "London", "Berlin"]
const skillsList = ["React", "TypeScript", "Node.js", "GraphQL", "Python"]

const randomItem = (arr: string[]) =>
  arr[Math.floor(Math.random() * arr.length)]

export const generateEmployees = (count: number): Employee[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `Employee ${index + 1}`,
    email: `employee${index + 1}@company.com`,
    department: randomItem(departments),
    role: randomItem(roles),
    salary: Math.floor(Math.random() * 50000) + 50000,
    joinDate: new Date(
      2020 + Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28)
    ).toISOString(),
    isActive: Math.random() > 0.5,
    skills: skillsList
      .sort(() => 0.5 - Math.random())
      .slice(0, 2),
    address: {
      city: randomItem(cities),
      state: "State",
      country: "USA",
    },
    projects: Math.floor(Math.random() * 10),
    lastReview: new Date().toISOString(),
    performanceRating: Number(
      (Math.random() * 5).toFixed(1)
    ),
  }))
}