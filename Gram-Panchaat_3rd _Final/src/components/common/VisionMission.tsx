// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../../styles/VisionMission.css";

const VisionMission = () => {
  const { t } = useTranslation();
  const [visionMissionData, setVisionMissionData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisionMission = async () => {
      try {
        const response = await fetch(
          "http://localhost:54112/api/vision-mission"
        );
        if (response.ok) {
          const data = await response.json();
          setVisionMissionData(data);
        }
      } catch (error) {
        console.error("Error fetching vision mission data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVisionMission();
  }, []);

  if (loading) {
    return (
      <section className="container my-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container my-5">
      <h3 className="section-title">{t("home.visionMission.title")}</h3>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card info-card p-4 h-100">
            <h5>
              {visionMissionData?.vision?.title || t("home.vision.title")}
            </h5>
            <p>
              {visionMissionData?.vision?.content || t("home.vision.content")}
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card info-card p-4 h-100">
            <h5>
              {visionMissionData?.mission?.title || t("home.mission.title")}
            </h5>
            <p>
              {visionMissionData?.mission?.content || t("home.mission.content")}
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card info-card p-4 h-100">
            <h5>
              {visionMissionData?.coreValues?.title ||
                t("home.visionMission.coreValues.title")}
            </h5>
            <ul className="mb-0">
              {visionMissionData?.coreValues?.values?.map((value, index) => (
                <li key={index}>{value}</li>
              )) || (
                <>
                  <li>{t("home.visionMission.coreValues.transparency")}</li>
                  <li>{t("home.visionMission.coreValues.accountability")}</li>
                  <li>{t("home.visionMission.coreValues.communityWelfare")}</li>
                  <li>
                    {t("home.visionMission.coreValues.sustainableGrowth")}
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="tagline mt-4">
        {visionMissionData?.tagline || t("home.tagline")}
      </div>
    </section>
  );
};

export default VisionMission;
