import "./App.css"
import StarRating from "./components/StarRating";
import Numbers from "./components/Numbers";
import InputTexts from "./components/InputTexts";
import {NumbersWithLimiByHTML} from "./components/Numbers";
import {NumbersWithLimiByCSS} from "./components/Numbers";
function App(){
    return (
        <div className="App-body">
            <h1>InputTexts</h1>
            <InputTexts />

            <h1>Numbers</h1>
            <Numbers/>
            <h1>NumbersWithLimiByHTML</h1>
            <NumbersWithLimiByHTML />
            <h1>NumbersWithLimiByCSS</h1>
            <NumbersWithLimiByCSS />
            <h1>StarRating</h1>
            <div style={{flexDirection: 'row'}}> 
            <StarRating />
            </div>
        </div>

    );
}
export default App;
