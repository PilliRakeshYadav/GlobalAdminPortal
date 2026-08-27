import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

function ProductSelector({
  apps,
  selectedApp,
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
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

  const filteredApps = useMemo(() => {
    const value = searchText.toLowerCase().trim();

    if (!value) {
      return apps;
    }

    return apps.filter((app) => {
      return (
        app.name.toLowerCase().includes(value) ||
        app.packageName.toLowerCase().includes(value)
      );
    });
  }, [apps, searchText]);

  const handleSelect = (app) => {
    onSelect(app);
    setSearchText("");
    setIsOpen(false);
  };

  return (
    <div
      className={`custom-select-wrapper ${
        isOpen ? "open" : ""
      }`}
      ref={wrapperRef}
    >
      <div
        className="select-trigger-wrap"
        onClick={() => {
          setIsOpen((previous) => !previous);
        }}
      >
        <div
          className={`select-trigger ${
            selectedApp ? "selected" : ""
          }`}
        >
          {selectedApp ? (
            <>
              <img
                src={selectedApp.logo}
                alt=""
                className="trigger-icon"
              />

              <span className="trigger-text">
                {selectedApp.name}
              </span>
            </>
          ) : (
            "Select Product"
          )}
        </div>

        <i className="fa-solid fa-angle-down"></i>
      </div>

      <div className="dropdown-content">
        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
        />

        <ul>
          {filteredApps.map((app) => (
            <li
              key={app.id}
              onClick={() => handleSelect(app)}
            >
              <div className="comp_info_wrap">
                <span className="comp_logo">
                  <img
                    src={app.logo}
                    alt={`${app.name} logo`}
                  />
                </span>

                <span className="comp_desc">
                  <span className="comp_title">
                    {app.name}
                  </span>

                  <span className="comp_info">
                    {app.packageName}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProductSelector;