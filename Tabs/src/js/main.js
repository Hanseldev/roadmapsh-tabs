const tabs = document.querySelectorAll(".tabs li");
const contents = document.querySelectorAll(".tab-content div");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach((tab) => {
      tab.classList.remove("active");
    });
    tab.classList.add("active");
    // console.log(index);

    contents.forEach((content) => (content.style.display = "none"));

    contents[index].style.display = "block";
  });
});
