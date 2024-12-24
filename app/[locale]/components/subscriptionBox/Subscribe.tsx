"use client";

import React from "react";
import style from "./Subscribe.module.scss";
import MailchimpSubscribe from "react-mailchimp-subscribe";
import SubscribeForm from "./SubscribeForm";

const Subscribe = () => {
  const url =
    "https://afdb.us18.list-manage.com/subscribe/post?u=6263721c720f578ea94184a1d&amp;id=9215f32211&amp;f_id=006b9ce6f0";
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.subTxt}>
            <h3>Subscribe to ADFI Newsletter</h3>
            <p className="mt-4">
              Stay updated with ADFI's quarterly newsletter showcasing the
              latest blogs and interviews, news, project updates and event
              listings related to digital financial inclusion in Africa.
            </p>
          </div>

          <MailchimpSubscribe
            url={url}
            render={({ subscribe, status, message }) => (
              <div>
                <SubscribeForm
                  status={status}
                  message={message}
                  onValidated={(formData: any) => subscribe(formData)}
                />
              </div>
            )}
          />
        </div>
      </div>
    </>
  );
};

export default Subscribe;
