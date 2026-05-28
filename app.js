let input=document.querySelector(".search input");
let btn=document.querySelector(".search button");
let wrapper=document.querySelector(".recent-wrapper");
let arr=[];

const searchWeather = ()=>{
    if(input.value === ""){
        showError();
        return;
    }
    getWeather(input.value);
}

const API_KEY="acb6d5c8ede548093c8da1b0f1871ea1";

async function getWeather(city) {
const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;    
    let response = await fetch(URL);
    let data= await response.json();
    if(data.cod != 200){
    showError();
    return;
    }
    let weather=data.weather[0].main;
    imgChange(weather);
    stats(data);
    Date_Time(data);
    arr = arr.filter((item)=> item.city !== city);
    arr.unshift({
        city:data.name,
        temp:data.main.temp
    });
    arr = arr.slice(0,4);
    renderRecent();
    saveLocalStorage(arr);  
}
 // show error function
 const showError=()=>{
    input.classList.add("shake");
    input.classList.add("error");
    input.value="";
    input.placeholder="Please enter city......";
    setTimeout(()=>{
        input.classList.remove("shake");
    },300);
 }
const saveLocalStorage=(arr)=>{
    let convertedData = JSON.stringify(arr);
    localStorage.setItem("recent", convertedData);
}

// Date and time
 const Date_Time=(data)=>{
     let sec=data.timezone;
     let utc=Date.now()+(new Date().getTimezoneOffset()*60000);
     let cityTime=utc + (sec*1000);
     let cityDate = new Date(cityTime);  
     let time = cityDate.toLocaleTimeString();
     let formattedDate = cityDate.toLocaleDateString("en-IN",{
        weekday:"long",
        day:"numeric",
        month:"short",
        year:"numeric"
     });
     document.querySelector("#date").innerText=formattedDate;
     document.querySelector("#time").innerText=time;
    }
//stats
const stats=(data)=>{
    document.querySelector(".city span").innerText=`${data.name}, ${data.sys.country}`;
    document.querySelector("#temp-weather").innerText=data.weather[0].main;
    document.querySelector("#temp-feelslike").innerText=` Feels Like ${data.main.feels_like}°C`
    document.querySelector(".temp-info h1").innerText=`${data.main.temp}°C`;
    document.querySelector("#humidity").innerText=`${data.main.humidity}%`;
    document.querySelector("#wind").innerText=`${data.wind.speed}km/h`;
    document.querySelector("#feelslike").innerText=`${data.main.feels_like}°C`;
    document.querySelector("#pressure").innerText=`${data.main.pressure}hPa`;

}
// image change
const imgChange=(weather)=>{
let icon=document.querySelector("#weather-icon");
if(weather==="Clear"){
    icon.className="wi wi-day-sunny";
     icon.style.color="gold";
}
else if(weather==="Clouds"){
    icon.className="wi wi-cloudy";
    icon.style.color="white";  
}
else if(weather==="Rain"){
    icon.className="wi wi-rain";
    icon.style.color="lightblue";
}
else if(weather==="Haze"){
    icon.className="wi wi-fog";
    icon.style.color="lightblue";
}
else if(weather==="Mist"){
    icon.className="wi wi-fog";
    icon.style.color="grey";
}
 }
const renderRecent=()=>{
wrapper.innerHTML = "";
arr.slice(0,4).forEach((item)=>{    
let card=document.createElement("div");
card.classList.add("rcard");
let para=document.createElement("p");
let para2=document.createElement("p");
para2.innerText=`${item.temp}°C`;
para.innerText=item.city;
card.appendChild(para);
card.appendChild(para2);
wrapper.appendChild(card);
})
}

 // default load
window.addEventListener("load",()=>{
    let storedData =localStorage.getItem("recent");
    if(storedData){
        arr = JSON.parse(storedData);
        renderRecent();
    }
    getWeather("Uttarakhand");
});

input.addEventListener("input",()=>{
    input.classList.remove("error");
});

btn.addEventListener("click",()=>{
    searchWeather();
});
input.addEventListener("keydown",(event)=>{
    if(event.key==="Enter"){
        event.preventDefault();
        searchWeather();
    }
})