import React, { useState } from "react";
import style from "./SubModal.module.scss";
import { motion } from "framer-motion";
import SubForm from "./SubForm";
import MailchimpSubscribe from "react-mailchimp-subscribe";

const overlayFunc = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.4,
    },
  },
};
const modalFunc = {
  hidden: {
    y: 200,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.2,
      type: "spring",
    },
  },
  exit: {
    //scale: 0,
    y: 200,
    opacity: 0,
    transition: {
      duration: 0.2,
    },
    //opacity: 0,
  },
};

const SubscribeModal = (props: any) => {
  const [received, setReceived] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const url =
    "https://afdb.us18.list-manage.com/subscribe/post?u=6263721c720f578ea94184a1d&amp;id=9215f32211&amp;f_id=006b9ce6f0";

  const handleSend = async () => {
    try {
      setIsLoading(true);

      //   const res = await axios.post(
      //     "http://localhost:8800/sendEmail",
      //     emailInfo
      //   );
      //console.log("res>", res);

      setIsLoading(false);
      setReceived(true);
    } catch (err: any) {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div className={style.container}>
        <motion.div
          className={style.overlay}
          key="overlay"
          onClick={props?.handleClose}
          variants={overlayFunc}
          initial="hidden"
          animate="visible"
          exit="exit"
        ></motion.div>
        <p></p>
        <motion.div
          className={received ? style.modalsm : style.modal}
          key="modal"
          variants={modalFunc}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <MailchimpSubscribe
            url={url}
            render={({ subscribe, status, message }) => (
              <SubForm
                handleClose={props.handleClose}
                received={received}
                status={status}
                message={message}
                onValidated={(formData: any) => subscribe(formData)}
              />
            )}
          />
        </motion.div>
      </div>
    </>
  );
};

export default SubscribeModal;
