# A5
## Authors
Names: Jacob chang

Emails: jacoc10@uci.edu

group#: 80

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
    I used ionic and angular to build the app. 


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
    Just the packages that we ran a4 with, the standard ionic and angular packages. Also ran npm install @ionic/storage-angular and installed the packages so my storage service would work.


3. How long, in hours, did it take you to complete this assignment?
    10 hours.

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    I mostly used the ionic framework website and slides, built in a very similar manner to A4. I followed the format used in A3 and A4, so I had a service that handled most the data, some data classes, and the storage system I used in A4 adapted to be used here. Needed to query for certain CSS stuff since I was unsure how to implement a filling circle and also why my history wasn't updating. Very similar to A4 so I was wondering why didn't work, found it was because angular 22 which my A5 is on changed detection, so i had to change it back to eager. Examples from Ionic framework website was were very helpful.
    https://ionicframework.com/docs/components



5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
    no


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

8.5/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 2/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 0.5/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

    I made a color scheme mainly black and yellow and followed it for all my pages. Also applied a font and ionicions so they is a set style that matches. Some other CSS stuff I used was padding, sizing, and alignments so everything fit neatly on pages.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

    I opted for a reusable header and tabs for page navigation. The header and tabs appear on every page for style and convience. The modals on home and record pages are really similar but aren't the same so I didn't reuse it.


9. pages.

    This app has 3 pages, a home page to set a calorie goal, a record page to log entires of calories consumed from a snack or meal, and a history page that displays the dates and calories consumed on past days.


10. interactive feature(s).

    Logging calories for the day, modals to type in the amount of calories or to set a calorie goal, a history page that displays past days and their total calorie counts.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

    The advanced feature I implemented was persistant storage so records actually are saved and it actually works as a tracker. Without a storage system this app is pretty much useless as it cannnot do its main function. The storage also allows the app to display past days and to store a goal that users can change at any time. 


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
    The app itself is very simple and there isn't that much text. Because of this it views well on both mobile and laptop browsers without changing text size, though some stuff does scale with the page. Some mobile principles I chose to follow were colors, icons, navigation bar, and modals. The colors and icons make it so its very easy to see what to do on the app. The modals make sure users are forced to input their action and also has the right cancelling functions to ensure mistakes can be corrected. Navigation bar very simple and makes moving between pages easy. Overall these put together create a experience that priotizes clarity which does sacrifice style.

