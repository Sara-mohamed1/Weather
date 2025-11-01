// decleration
var dataList = [];
var searchInput = document.querySelector("#searchInput");
var lastSearch = "Alexandria";



// addEventListener
searchInput.addEventListener("input", function (e) {
    var term = e.target.value.trim();
    if (term === "") {
        getData(lastSearch);
    } else {
        searchData(term);
    }
});

// get data

async function getData(location = "Alexandria") {
    var data = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=cb438cee3cfd41d4948174710252710&q=${location}&days=3`);
    var result = await data.json();
    console.log(result);
    if (!result || !result.forecast) {
        display(dataList);
        return;
    }
    dataList = result.forecast.forecastday.map((day) => ({ ...day, location: result.location, }));
    lastSearch = location;
    display(dataList, result.current);
}
getData();

// display data
function display(list, current) {
    if (!list || list.length === 0) return;
    var getDateInfo = (dateStr) => {
        var parts = dateStr.split("-");
        var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
        return {
            day: d.toLocaleDateString("en-US", { weekday: "long" }),
            date: d.toLocaleDateString("en-US", { day: "numeric", month: "long" }),
        };
    };

    var day1 = getDateInfo(list[0].date);
    var day2 = getDateInfo(list[1].date);
    var day3 = getDateInfo(list[2].date);

    var cartona = `
   <div class="col-md-4 " >
                <div class="color" id="today">
                    <div class="top-header d-flex justify-content-between" >
                        <div class="day ">${day1.day}</div>
                        <div class=" date">${day1.date}</div>
                    </div>
                </div>

                <div class="lower-header">
                   ${list[0].location.name}

                    <div class="degree">
                        <div class="num">${current.temp_c}<sup>o</sup>C</div>

                        <div class="forecast-icon">
                            <img src="https:${current.condition.icon}" alt="" width="90">
                        </div>
                        <div class="custom">${current.condition.text}</div>
                        <div class="mb-3">
                            <span class="pe-3"><img src="images/icon-umberella.png" alt=""> ${list[0].day.daily_chance_of_rain || 0}%</span>
                            <span class="pe-3"><img src="images/icon-wind.png" alt=""> ${current.wind_kph}km/h</span>
                            <span class="ps-3"><img src="images/icon-compass.png" alt=""> ${current.wind_dir}</span>
                        </div>
                    </div>
                </div>

            </div>


            <div class="col-md-4 color-tow " >
                <div class="color">
                    <div class="top-header" ">
                        <div class="day text-center">${day2.day}</div>

                    </div>
                </div>




                <div class="lower-header-tow">


                    <div class="text-center mt-3">
                        <img src="https:${list[1].day.condition.icon}" alt="" width="50">
                    </div>
                    <div class="number text-center">${list[1].day.avgtemp_c}<sup>o</sup>C</div>
                    <div class="degre text-center">${list[1].day.mintemp_c}<sup>o</sup></div>

                    <div class="custom text-center mt-4">${list[1].day.condition.text}</div>
                </div>


            </div>






            <div class="col-md-4 " >
                <div class="color">
                    <div class="top-header" ">
                        <div class="day text-center">${day3.day}</div>

                    </div>
                </div>




                <div class="lower-header">


                    <div class="text-center">
                        <img src="https:${list[2].day.condition.icon}" alt="" width="50">
                    </div>
                    <div class="number text-center">${list[2].day.avgtemp_c}<sup>o</sup>C</div>
                    <div class="degre text-center">${list[2].day.mintemp_c}<sup>o</sup></div>

                    <div class="custom text-center mt-4">${list[2].day.condition.text}</div>
                </div>


            </div>


  
  `
        ;

    document.querySelector("#today").innerHTML = cartona;
}

// search function
function searchData(term) {
    getData(term);
}


