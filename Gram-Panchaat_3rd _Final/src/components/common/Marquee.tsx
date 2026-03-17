// @ts-nocheck
import React from "react";
import { useTranslation } from "react-i18next";
import "../../styles/Marquee.css";

const Marquee = () => {
  const { t } = useTranslation();

  return (
    <div className="marquee">
      <div className="marquee-content">{t("home.marquee")}</div>
    </div>
  );
};

export default Marquee;
