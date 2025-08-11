import "./WeatherForecast.css";

function WeatherForecast(props) {
  const weather = props.weather;
  return (
    <div className="weather">
      <h2>Day of the Week: {weather.day}</h2>
      <img src={weather.img} alt={weather.imgAlt} />
      <p>
        <span>conditions: </span>
        {weather.conditions}
      </p>
      <p>
        <span>time: </span>
        {weather.time}
      </p>
    </div>
  );
}

export default WeatherForecast;
