// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t, i18n } = useTranslation();
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await fetch("http://localhost:54112/api/contact");
        if (response.ok) {
          const data = await response.json();
          setContactData(data);
        }
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };
    fetchContact();
  }, []);

  const toLocalizedDigits = (str, lang) => {
    if (lang !== "mr") return str;
    return str.replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
  };

  return (
    <section className="container my-5">
      <style>{`
        .contact-card {
          min-height: 140px;
        }
      `}</style>
      <h3 className="section-title">{t("home.contact.title")}</h3>
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card contact-card p-3">
            <h6>{t("home.contact.officeAddress")}</h6>
            <p>
              {contactData?.addressText || t("home.contact.officeAddressText")}
            </p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card contact-card p-3">
            <h6>{t("home.contact.phone")}</h6>
            <p>
              {toLocalizedDigits(
                contactData?.phoneText || t("home.contact.phoneNumber"),
                i18n.language
              )}
            </p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card contact-card p-3">
            <h6>{t("home.contact.email")}</h6>
            <p>{contactData?.emailText || t("home.contact.emailAddress")}</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card contact-card p-3">
            <h6>{t("home.contact.workingHours")}</h6>
            <p>
              {contactData?.officeHoursText ||
                t("home.contact.workingHoursText", {
                  start: toLocalizedDigits("9", i18n.language),
                  end: toLocalizedDigits("5", i18n.language),
                })}
              <br />
              {t("home.contact.workingDays")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
