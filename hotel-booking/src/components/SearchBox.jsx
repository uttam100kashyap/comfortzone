import "./SearchBox.css";

function SearchBox() {
  return (
    <div className="search-box">

      <input type="text" placeholder="Where to?" className="search-input" />
<span className="material-icons icon">location_on</span>

<input type="date" className="search-input" />
<span className="material-icons icon">calendar_month</span>

<select className="search-input">
  <option>1 Guest</option>
  <option>2 Guests</option>
  <option>3 Guests</option>
</select>
<span className="material-icons icon">person</span>
    </div>
  );
}

export default SearchBox;