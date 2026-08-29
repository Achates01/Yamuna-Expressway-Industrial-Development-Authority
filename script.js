```javascript
// =========================================
// MOBILE MENU
// =========================================

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("active");
});


// =========================================
// RESULT FORM
// =========================================

const resultForm =
    document.getElementById("resultForm");

const applicationNumber =
    document.getElementById("applicationNumber");

const resultContainer =
    document.getElementById("resultContainer");

const buttonText =
    document.getElementById("buttonText");

const loader =
    document.getElementById("loader");


// =========================================
// RESULT ELEMENTS
// =========================================

const resultApplication =
    document.getElementById("resultApplication");

const resultName =
    document.getElementById("resultName");

const resultPlotSize =
    document.getElementById("resultPlotSize");

const resultSector =
    document.getElementById("resultSector");

const statusText =
    document.getElementById("statusText");

const statusIcon =
    document.getElementById("statusIcon");


// =========================================
// FORM SUBMISSION
// =========================================

resultForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const application =
            applicationNumber.value.trim();

        if (!application) {

            alert(
                "Please enter your application number."
            );

            applicationNumber.focus();

            return;
        }


        // Show loader

        buttonText.classList.add("hidden");

        loader.classList.remove("hidden");


        // Simulate API request

        setTimeout(() => {

            showDemoResult(application);

            buttonText.classList.remove("hidden");

            loader.classList.add("hidden");

        }, 1200);

    }
);


// =========================================
// DEMO RESULT
// =========================================

function showDemoResult(application) {

    /*
        IMPORTANT:

        This is demo data only.

        In a production application,
        replace this section with an API call:

        fetch("/api/result/" + application)

        Do NOT scrape or expose a government
        database directly from frontend JavaScript.
    */


    resultApplication.textContent =
        application;

    resultName.textContent =
        "Demo Applicant";

    resultPlotSize.textContent =
        "200 Sq. Meter";

    resultSector.textContent =
        "Sector 18";


    statusText.textContent =
        "Successful";

    statusIcon.textContent =
        "✓";


    resultContainer.classList.remove(
        "hidden"
    );


    resultContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}
```
