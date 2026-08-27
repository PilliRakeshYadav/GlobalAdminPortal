import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from "date-fns";


const RANGE_OPTIONS = [
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "Last Month",
  "Custom Range",
];


function DateRangePicker({
  value,
  onChange,
}) {
  const pickerRef = useRef(null);

  const today = new Date();


  const initialRange = value || {
    startDate: today,
    endDate: today,
  };


  const [isOpen, setIsOpen] =
    useState(false);


  const [tempRange, setTempRange] =
    useState(initialRange);


  const [selectingEnd, setSelectingEnd] =
    useState(false);


  const [leftMonth, setLeftMonth] =
    useState(
      startOfMonth(
        subMonths(initialRange.startDate, 1)
      )
    );


  const rightMonth = useMemo(
    () => addMonths(leftMonth, 1),
    [leftMonth]
  );


  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);


  const selectPreset = (rangeName) => {
    let startDate = today;
    let endDate = today;


    switch (rangeName) {
      case "Today":
        startDate = today;
        endDate = today;
        break;


      case "Yesterday":
        startDate = subDays(today, 1);
        endDate = subDays(today, 1);
        break;


      case "Last 7 Days":
        startDate = subDays(today, 6);
        endDate = today;
        break;


      case "Last 30 Days":
        startDate = subDays(today, 29);
        endDate = today;
        break;


      case "This Month":
        startDate = startOfMonth(today);
        endDate = today;
        break;


      case "Last Month": {
        const previousMonth =
          subMonths(today, 1);

        startDate =
          startOfMonth(previousMonth);

        endDate =
          endOfMonth(previousMonth);

        break;
      }


      case "Custom Range":
        setSelectingEnd(false);
        return;


      default:
        return;
    }


    const newRange = {
      startDate,
      endDate,
    };


    setTempRange(newRange);

    setLeftMonth(
      startOfMonth(startDate)
    );

    setSelectingEnd(false);
  };


  const handleDayClick = (day) => {
    if (!selectingEnd) {
      setTempRange({
        startDate: day,
        endDate: day,
      });

      setSelectingEnd(true);

      return;
    }


    if (
      isBefore(
        day,
        tempRange.startDate
      )
    ) {
      setTempRange({
        startDate: day,
        endDate: tempRange.startDate,
      });
    } else {
      setTempRange({
        startDate: tempRange.startDate,
        endDate: day,
      });
    }


    setSelectingEnd(false);
  };


  const handleCancel = () => {
    setTempRange(initialRange);
    setSelectingEnd(false);
    setIsOpen(false);
  };


  const handleApply = () => {
    onChange(tempRange);
    setSelectingEnd(false);
    setIsOpen(false);
  };


  const isInSelectedRange = (day) => {
    return (
      (
        isAfter(
          day,
          tempRange.startDate
        ) ||
        isSameDay(
          day,
          tempRange.startDate
        )
      ) &&
      (
        isBefore(
          day,
          tempRange.endDate
        ) ||
        isSameDay(
          day,
          tempRange.endDate
        )
      )
    );
  };


  const renderCalendar = (
    month,
    type
  ) => {
    const calendarStart =
      startOfWeek(
        startOfMonth(month)
      );

    const calendarEnd =
      endOfWeek(
        endOfMonth(month)
      );

    const days =
      eachDayOfInterval({
        start: calendarStart,
        end: calendarEnd,
      });


    return (
      <div
        className={`drp-calendar ${type}`}
      >
        <div className="calendar-table">

          <div className="calendar-header">

            {type === "left" ? (
              <button
                type="button"
                className="calendar-nav"
                onClick={() =>
                  setLeftMonth(
                    subMonths(
                      leftMonth,
                      1
                    )
                  )
                }
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
            ) : (
              <span className="calendar-nav-space" />
            )}


            <strong>
              {format(month, "MMM yyyy")}
            </strong>


            {type === "right" ? (
              <button
                type="button"
                className="calendar-nav"
                onClick={() =>
                  setLeftMonth(
                    addMonths(
                      leftMonth,
                      1
                    )
                  )
                }
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            ) : (
              <span className="calendar-nav-space" />
            )}

          </div>


          <div className="calendar-weekdays">
            <span>Su</span>
            <span>Mo</span>
            <span>Tu</span>
            <span>We</span>
            <span>Th</span>
            <span>Fr</span>
            <span>Sa</span>
          </div>


          <div className="calendar-days">

            {days.map((day) => {
              const outsideMonth =
                !isSameMonth(
                  day,
                  month
                );

              const selectedStart =
                isSameDay(
                  day,
                  tempRange.startDate
                );

              const selectedEnd =
                isSameDay(
                  day,
                  tempRange.endDate
                );

              const inRange =
                isInSelectedRange(day);


              return (
                <button
                  type="button"
                  key={day.toISOString()}
                  className={[
                    "calendar-day",

                    outsideMonth
                      ? "off"
                      : "",

                    inRange
                      ? "in-range"
                      : "",

                    selectedStart
                      ? "start-date active"
                      : "",

                    selectedEnd
                      ? "end-date active"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() =>
                    handleDayClick(day)
                  }
                >
                  {format(day, "d")}
                </button>
              );
            })}

          </div>

        </div>
      </div>
    );
  };


  return (
    <div
      className="date-range-wrapper"
      ref={pickerRef}
    >

      {/* CLOSED FIELD */}

      <button
        type="button"
        className="input-field date-range-trigger"
        onClick={() =>
          setIsOpen(
            (previous) => !previous
          )
        }
      >
        <span>
          {format(
            initialRange.startDate,
            "MMMM d, yyyy"
          )}

          {" - "}

          {format(
            initialRange.endDate,
            "MMMM d, yyyy"
          )}
        </span>


        <i className="fa-solid fa-calendar"></i>
      </button>


      {/* DATE PICKER */}

      {isOpen && (
        <div className="daterangepicker ltr show-ranges opensleft show-calendar">

          {/* LEFT RANGE MENU */}

          <div className="ranges">
            <ul>
              {RANGE_OPTIONS.map(
                (range) => (
                  <li
                    key={range}
                    onClick={() =>
                      selectPreset(range)
                    }
                  >
                    {range}
                  </li>
                )
              )}
            </ul>
          </div>


          {/* LEFT CALENDAR */}

          {renderCalendar(
            leftMonth,
            "left"
          )}


          {/* RIGHT CALENDAR */}

          {renderCalendar(
            rightMonth,
            "right"
          )}


          {/* BOTTOM BUTTON AREA */}

          <div className="drp-buttons">

            <span className="drp-selected">
              {format(
                tempRange.startDate,
                "MM/dd/yyyy"
              )}

              {" - "}

              {format(
                tempRange.endDate,
                "MM/dd/yyyy"
              )}
            </span>


            <button
              type="button"
              className="cancelBtn btn btn-sm btn-default"
              onClick={handleCancel}
            >
              Cancel
            </button>


            <button
              type="button"
              className="applyBtn btn btn-sm btn-primary"
              onClick={handleApply}
            >
              Apply
            </button>

          </div>

        </div>
      )}

    </div>
  );
}


export default DateRangePicker;