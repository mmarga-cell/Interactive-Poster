
// =================================================
// ✅ ➊ Paste your model URL
// =================================================
   const URL = "https://teachablemachine.withgoogle.com/models/yV-o9cExk/";


// =================================================
// ✔️ Initialize the model and webcam
// =================================================
   // ⁉️ Assign variables
   let model, webcam, labelContainer, maxPredictions;
   // ⁉️ Tracks if a window has already been opened
   let hasOpenedWindow = false;
   // ⁉️ Probability threshold (80%) for triggering an action
   const THRESHOLD = 0.9;


   async function init() {
      // =================================================
      // ❌ No need to change
      // =================================================
      // ⁉️ URL + "model.json": Construct the model URL
      // ⁉️ URL + "metadata.json": Construct the metadata URL
      const modelURL = URL + "model.json"; 
      const metadataURL = URL + "metadata.json";

      // ⁉️ Load the model and get the number of prediction classes
      model = await tmImage.load(modelURL, metadataURL); 
      maxPredictions = model.getTotalClasses();

      // =================================================
      // ✅ ➋ new tmImage.Webcam(400, 400, true): 400x400 resolution
      //      🫲 true: mirror the webcam (flipped)
      //      🫱 false: showing the image as it is captured (not be flipped)
      // =================================================
      webcam = new tmImage.Webcam(400, 400, true); 
     
      // =================================================
      // ❌ No need to change
      // =================================================
      // ⁉️ Request access to the webcam
      await webcam.setup(); 
      // ⁉️ Start the webcam stream
      await webcam.play(); 
      // ⁉️ Start the loop function for continuous prediction
      requestAnimationFrame(loop); 

      // =================================================
      // ✔️ Create the webcam and label containers
      // =================================================
      // ⁉️ Append webcam canvas to the container
      $("#webcam-container").append(webcam.canvas); 
      // ⁉️ Select the label container for predictions
      labelContainer = $("#label-container"); 
      // ⁉️ Create a placeholder for each prediction label
      for (let i = 0; i < maxPredictions; i++) {
          labelContainer.append("<div></div>"); 
      }
   }


// =================================================
// ❌ No need to change: continuously updates the webcam feed and runs predictions in real-time
// =================================================
   async function loop() {
      // ⁉️ Update the webcam frame
      webcam.update();
      // ⁉️ Run prediction on the current frame
      await predict();
      // ⁉️ Continue the loop function for real-time updates
      requestAnimationFrame(loop);
   }


// =================================================
// ✔️ Runs the model’s prediction on the current webcam frame
// =================================================
   async function predict() {
      // ⁉️ Get predictions for the current webcam frame
      const prediction = await model.predict(webcam.canvas);
      // ⁉️ Create an array of probabilities from the prediction results
      const probabilities = prediction.map(p => p.probability);

      // ⁉️ Find the highest probability value
      let maxProb = Math.max(...probabilities);
      // ⁉️ Find the index of the highest probability class
      let maxIndex = probabilities.indexOf(maxProb);

      // =================================================
      // ✅ ➌ Apply _____ when a specific model is detected
      // =================================================
      if (maxIndex === 0) {
      document.querySelector("#mainText1").className = "variable1";
        document.querySelector("#mainText3").className = "variable1";
        document.querySelector("#mainText3").textContent = "02.27.2026";
        document.querySelector("#image1").src = "img/OTTO1573s.jpg";
        document.querySelector("#image1").style.bottom = "500px";
        document.querySelector("#image1").style.left = "30px";
        document.querySelector("#image1").style.rotate = "20deg";
      } 
      else if (maxIndex === 1) {
      document.querySelector("#mainText1").className = "variable1";
        document.querySelector("#mainText4").className = "variable1";
        document.querySelector("#mainText4").textContent = "at 4:30pm";
        document.querySelector("#image2").src = "img/DeepTalk5000.png";
        document.querySelector("#image2").style.bottom = "500px";
        document.querySelector("#image2").style.left = "250px";
        document.querySelector("#image2").style.rotate = "-20deg";

      } 
      else if (maxIndex === 2) {
      document.querySelector("#mainText1").className = "variable1";
        document.querySelector("#mainText2").className = "variable1";
        document.querySelector("#mainText2").textContent = "Creative Coder";
        document.querySelector("#image3").src = "img/morakana_cumulus.png";
        document.querySelector("#image3").style.bottom = "100px";
        document.querySelector("#image3").style.left = "60px";
        document.querySelector("#image3").style.rotate = "30deg";

      }
      else if (maxIndex === 3) {
      document.querySelector("#mainText1").className = "variable1";
        document.querySelector("#mainText5").className = "variable1";
        document.querySelector("#mainText5").textContent = "Graphic Designer";
         document.querySelector("#image4").src = "img/tiri_oracle2.jpg";
        document.querySelector("#image4").style.bottom = "250px";
        document.querySelector("#image4").style.left = "900px";
        document.querySelector("#image4").style.rotate = "-20deg";
      }
      else if (maxIndex === 4) {
         document.querySelector("#mainText1").className = "variable2";
         document.querySelector("#mainText6").className = "variable1";
         document.querySelector("#mainText6").textContent = "Educator";
         document.querySelector("#image5").src = "img/doppelganger_2022-1.jpg";
        document.querySelector("#image5").style.bottom = "300px";
        document.querySelector("#image5").style.left = "1200px";
        document.querySelector("#image5").style.rotate = "20deg";
        
      }
      else if (maxIndex === 5) {
         document.querySelector("#mainText1").className = "variable1";
         document.querySelector("#mainText6").className = "variable1";
         document.querySelector("#mainText6").textContent = "Educator";
         document.querySelector("#image5").src = "img/doppelganger_2022-1.jpg";
        document.querySelector("#image5").style.bottom = "300px";
        document.querySelector("#image5").style.left = "1200px";
        document.querySelector("#image5").style.rotate = "20deg";
        location.reload();
      }

      } 

      // =================================================
      // ✔️ Display prediction results on the screen
      // =================================================
      $("#label-container").children().each((index, element) => {
          $(element).text(prediction[index].className + ": " + prediction[index].probability.toFixed(2));
      });


      /* eslint-disable react/no-unknown-property */

     
      // =================================================

// =================================================
// ❌ No need to change: automatically run init() after the page loads
// =================================================
   $(document).ready(init);