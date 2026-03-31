const getCurrentTimestamp = () => {
  const now = new Date();
  const year = now.getFullYear().toString();
  const month = (now.getMonth() + 1).toString().padStart(2, "0");
  const date = now.getDate().toString().padStart(2, "0");
  const hour = now.getHours().toString().padStart(2, "0");
  const minute = now.getMinutes().toString().padStart(2, "0");
  const second = now.getSeconds().toString().padStart(2, "0");
  const millisecond = now.getMilliseconds().toString().padStart(3, "0");

  return `${year}${month}${date}${hour}${minute}${second}${millisecond}`;
};

export default getCurrentTimestamp;