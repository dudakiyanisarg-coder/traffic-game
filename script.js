/**Name:Nisarg Dudakiya
Student number:000960088
date created:23/6/25
This is the Javascript file for all fucntions and logic of this game **/
document.addEventListener("DOMContentLoaded", function() {
    let score = 0;
    let redLight = document.getElementById("red");
    let yellowLight = document.getElementById("yellow");
    let greenLight = document.getElementById("green");
    let message = document.getElementById("message");
    let scorenum = document.getElementById("score");
    let level = document.querySelectorAll("input[name='difficulty']");
    let restartButton = document.getElementById("restart");
    let spawnButton = document.getElementById("spawn");
    let road = document.getElementById("road");
    let lightIndex = 0;
    let lightInterval;
    let isGreenLight = false; 
    /**
     * This is the function to return the selected level by user 
     * @returns The selected level according to which the traffic light will speed up or slow down 
     */
    function getLevel() {
        let selectedLevel;
        level.forEach(radio => {
            if (radio.checked) {
                selectedLevel = parseInt(radio.value);
            }
        });
        return selectedLevel;
    }
    /**
     * This is the function to change light and display the message accordingly 
     */
    function changeLight() {
        let lights = [redLight, yellowLight, greenLight];
        lights.forEach(light => light.style.background = "gray");
    
        if (lights[lightIndex] === greenLight) {
            lights[lightIndex].style.background = "green";
            message.textContent = "Go!";
            isGreenLight = true;
        } else if (lights[lightIndex] === redLight) {
            lights[lightIndex].style.background = "red";
            message.textContent = "STOP!";
            isGreenLight = false;
        } else {
            lights[lightIndex].style.background = "yellow";
            message.textContent = "STOP!";
            isGreenLight = false;
        }
    
        lightIndex = (lightIndex + 1) % 3;
    }
    /**
     * This is the function to start game with easy as default level 
     */
    function startGame() {
        clearInterval(lightInterval);
        changeLight();
        lightInterval = setInterval(changeLight, getLevel() || 3000); 
    }
    /**
     * This is the dynamic function which we needed to create a SVG element of car and it counts the score when clicked on car 
     */
    function spawnCar() {
        
        let car = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        car.setAttribute("width", "100");
        car.setAttribute("height", "50");
        car.setAttribute("fill", "red");
        car.setAttribute("x", "-80");
        car.setAttribute("y", "25");  
        road.appendChild(car);

        let carX = -80;

        
        let carMovement = setInterval(function() {
            if (carX < 420) {
                carX += 2; 
                car.setAttribute("x", carX);
            } else {
                clearInterval(carMovement);
                road.removeChild(car);  
            }
        }, 10);  

        car.addEventListener("click", function() {
            if (isGreenLight) {
                score++;
                scorenum.textContent = score;
            }
        });
    }

    /**
     * This responds to spawn button and gives another car to get a higher score .It is a trick which everybody would not think of . 
     */
    spawnButton.addEventListener("click", spawnCar);
    /**
     * This responds to restart button and clears everything to start game again ,
     */
    restartButton.addEventListener("click", function() {
        score = 0;
        scorenum.textContent = score;
        road.innerHTML = "<rect width='520' height='105' fill='gray' />"; 
        startGame();
    });
    /**
     * Whenever the level is changed a new game is started 
     */
    level.forEach(radio => {
        radio.addEventListener("change", startGame);
    });  
    setInterval(spawnCar, 3000); 

    startGame();  
});