"use client";
import FusePageSimple from "@fuse/core/FusePageSimple";
import React from "react";

function WelcomeDashboardAppView() {
  const user = { firstName: "John", lastName: "Doe" }; // Example user data

  return (
    <FusePageSimple
      header={
        <div className="flex flex-col items-center text-center py-8">
          <h1 className="text-3xl font-bold">
            Welcome, {user.firstName} {user.lastName}!
          </h1>
        </div>
      }
      content={
        <div className="flex flex-col items-center text-center p-8">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">About This App</h2>
            <p className="text-gray-600">
              Vaccination App is a fullstack web application designed to support
              vaccination centers in managing and monitoring vaccination
              operations efficiently. This platform enables real-time tracking
              of patients, vaccine doses, appointments, and personnel
              activities, while providing role-based access for medical staff,
              center managers, and system administrators.
            </p>
          </div>
        </div>
      }
    />
  );
}

export default WelcomeDashboardAppView;
