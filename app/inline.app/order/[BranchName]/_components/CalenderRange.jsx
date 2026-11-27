import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { zhTW } from "date-fns/locale";

export default function CalenderRange({ selectedDate, onChange }) {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const maxAllowedDate = new Date();

  maxAllowedDate.setDate(today.getDate() + 7);
  return (
    <DatePicker
      showIcon
      timeZone="Asia/Taipei"
      selected={selectedDate}
      onChange={onChange}
      minDate={tomorrow}
      maxDate={maxAllowedDate} // 👈 最大只能選 7 天後的日期
      locale={zhTW}
      dateFormat="yyyy/MM/dd (E)"
      inline
      showDisabledMonthNavigation
    />
  );
}
