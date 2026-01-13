import styles from "./Welcomemessage.module.css";

const Welcomemessage = ({ todoitems }) => {
  return (
    todoitems.length == 0 && <p className={styles.message}> Enjoy Your Day!</p>
  );
};

export default Welcomemessage;
