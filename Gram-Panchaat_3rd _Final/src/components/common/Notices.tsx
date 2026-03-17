// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../../styles/Notices.css";

const Notices = () => {
  const { t } = useTranslation();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/notices")
      .then((res) => res.json())
      .then((data) => {
        setNotices(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching notices:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="container my-5">
        <h3 className="section-title">
          {t("home.notices.importantNoticesTitle")}
        </h3>
        <div className="text-center">Loading notices...</div>
      </section>
    );
  }

  return (
    <section className="container my-5">
      <h3 className="section-title">
        {t("home.notices.importantNoticesTitle")}
      </h3>
      <div className="row g-4">
        {notices.map((notice, index) => (
          <div key={notice._id || index} className="col-md-4">
            <div className="card notice-card p-3">
              <span className="badge badge-category mb-2">
                {notice.category} | {new Date(notice.date).toLocaleDateString()}
              </span>
              <h6>{notice.title}</h6>
              <p>{notice.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Notices;
