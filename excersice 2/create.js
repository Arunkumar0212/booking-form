class FormValidation {
  constructor() {
    this.eventTitleInput = document.querySelector("#eventTitleInput");
    this.organizerNameInput = document.querySelector("#organizerName");
    this.eventType = document.querySelector("#event-type");
    this.seatsInput = document.querySelector("#no-of-seats");
    this.eventDateInput = document.querySelector("#eventDate");
    this.startTimeInput = document.querySelector("#startTime");
    this.endTimeInput = document.querySelector("#end-time");
    this.locationInput = document.querySelector("#location");
    this.priceInput = document.querySelector("#price");

    this.createButton = document.querySelector("#create");
    this.cancelButton = document.querySelector("#cancel");

    this.allInputs = [
      this.eventTitleInput,
      this.organizerNameInput,
      this.eventType,
      this.seatsInput,
      this.eventDateInput,
      this.startTimeInput,
      this.endTimeInput,
      this.locationInput,
      this.priceInput,
    ];

    this.errorSelectors = {
      eventTitleInput: {
        sel: "#content>.input>.errorTitle",
        msg: "Event Title cannot be empty",
        regex: /^[a-zA-Z\s]{3,100}$/,
        failMsg: "Must be 3-100 charactersonly letters spaces allowed",
      },
      organizerName: {
        sel: "#content>.input>.errorOrganizer",
        msg: "Organizer name cannot be empty",
        regex: /^[a-zA-Z\s]{3,100}$/,
        failMsg: "Must be 3-100 characters only letters spaces allowed ",
      },
      "event-type": {
        sel: ".errorType",
        msg: "Please choose the type",
      },
      "no-of-seats": {
        sel: "#content>.groupTwoColumn>.input>.errorSeats",
        msg: "Please choose number of seats",
        type: "integer",
        min: 1,
        failMsg: "Seats must be a whole number and  minimum 1.",
      },
      eventDate: {
        sel: "#content>.groupThreeColumn>.input>.errorDate",
        msg: "Please choose the date",
      },
      startTime: {
        sel: "#content>.groupThreeColumn>.input>.errorStart",
        msg: "Please choose the Start Time.",
      },
      "end-time": {
        sel: "#content>.groupThreeColumn>.input>.errorEnd",
        msg: "Please choose the End Time.",
        timeFailMsg: "End Time must be after Start Time.",
      },
      location: {
        sel: "#content>.groupTwoColumn>.input>.errorLocation",
        msg: "Location cannot be empty",
        parent: "#location-div",
        regex: /^[a-zA-Z\s]*$/,
        failMsg: "Location can only contain letters and spaces.",
      },
      price: {
        sel: "#content>.groupTwoColumn>.input>.errorPrice",
        msg: "Please enter the amount",
        parent: "#price-div",
        type: "float",
        min: 0,
        failMsg: "Price must be a non-negative number.",
      },
    };

    this.setupEventListeners();
    this.resetForm();
  }

  displayError(errorSelector, message, isValid) {
    const error = document.querySelector(errorSelector);
    if (error) {
      error.textContent = isValid ? "" : message;
      if (isValid) {
        error.classList.remove("error-visible");
      } else {
        error.classList.add("error-visible");
      }
    }
  }

  toggleInputClass(element, isValid) {
    if (element) {
      const isParentDiv =
        element.id === "location-div" || element.id === "price-div";
      if (isValid) {
        element.classList.remove("wrong");
        if (isParentDiv) element.classList.remove("wrong-icon");
      } else {
        element.classList.add("wrong");
        if (isParentDiv) element.classList.add("wrong-icon");
      }
    }
  }

  setupEventListeners() {
    this.cancelButton.addEventListener("click", () => this.resetForm());

    if (this.eventType) {
      this.eventType.addEventListener("change", () =>
        this.validateInput(this.eventType.id)
      );
    }

    const setupPickerOnFocus = (input) => {
      if (input) {
        input.addEventListener("click", () => {
          if (input.showPicker) {
            input.showPicker();
          }
        });
      }
    };

    setupPickerOnFocus(this.eventDateInput);
    setupPickerOnFocus(this.startTimeInput);
    setupPickerOnFocus(this.endTimeInput);

    this.allInputs.forEach((input) => {
      if (input && input.id !== "event-type") {
        const eventType =
          input.type === "text" || input.type === "number" ? "blur" : "change";

        if (input.type === "date" || input.type === "time") {
          input.addEventListener("change", () => this.validateInput(input.id));
        } else {
          input.addEventListener(eventType, () => this.validateInput(input.id));
        }
      }
    });

    this.createButton.addEventListener("click", () => {
      
      this.checkFormValidity(true);
    });
  }

  checkFormValidity(showErrors = false) {
    let formIsValid = true;
    const allFieldIds = Object.keys(this.errorSelectors);

    allFieldIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      if (!this.validateInput(id, showErrors)) {
        formIsValid = false;
      }
    });

    if (formIsValid && showErrors) {
      alert("Form is valid! Ready to submit.");
    }

  }

  validateInput(elementId, showErrors = false) {

    const inputElement = document.getElementById(elementId);
    const selectors = this.errorSelectors[elementId];

    if (!inputElement || !selectors) return false;

    const isSelect = inputElement.tagName === "SELECT";
    const isFilled = isSelect
      ? inputElement.selectedIndex !== 0
      : inputElement.value.trim() !== "";
    const value = isSelect ? inputElement.value : inputElement.value.trim();

    const shouldValidate = showErrors || isFilled;

    if (!shouldValidate) return true;

    let isValid = true;
    let message = "";
    
    let targetElement = selectors.parent
      ? document.querySelector(selectors.parent)
      : inputElement;

    if (!isFilled) {
      message = selectors.msg;
      isValid = false;
    } else {
      let failMsg = selectors.failMsg;

      if (elementId === "end-time") {
        const startTime = this.startTimeInput.value;
        const endTime = value;

        if (startTime && endTime && endTime <= startTime) {
          isValid = false;
          message = selectors.timeFailMsg;
        }
      }

      if (isValid) {
        if (selectors.regex && !selectors.regex.test(value)) {
          isValid = false;
          message = failMsg;
        } else if (selectors.type === "integer" || selectors.type === "float") {
          const numValue = parseFloat(value);

          if (isNaN(numValue)) {
            isValid = false;
          } else if (selectors.type === "integer" && numValue % 1 !== 0) {
            isValid = false;
          } else if (selectors.min !== undefined && numValue < selectors.min) {
            isValid = false;
          }

          if (!isValid) {
            message = failMsg;
          }
        }
      }
    }

    if (showErrors || !isValid) {
      this.toggleInputClass(targetElement, isValid);
      this.displayError(selectors.sel, message, isValid);
    } else {
      this.toggleInputClass(targetElement, true);
      this.displayError(selectors.sel, "", true);
    }

    return isValid;
  }

  resetForm() {
    this.allInputs.forEach((element) => {
      if (element) {
        element.value = "";
        element.classList.remove("wrong");
        if (element.tagName === "SELECT") {
          element.selectedIndex = 0;
        }
      }
    });

    document.querySelectorAll("#location-div, #price-div").forEach((el) => {
      el.classList.remove("wrong", "wrong-icon");
    });

    const specificErrorSelectors = [
      ".errorTitle",
      ".errorOrganizer",
      ".errorType",
      ".errorSeats",
      ".errorDate",
      ".errorStart",
      ".errorEnd",
      ".errorLocation",
      ".errorPrice",
    ];

    specificErrorSelectors.forEach((selector) => {
      const errorElement = document.querySelector(selector);
      if (errorElement) {
        errorElement.textContent = "";
        errorElement.classList.remove("error-visible");
      }
    });
  }
}

const formValidator = new FormValidation();
