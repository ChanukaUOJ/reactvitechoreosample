# How to deploy React + Vite application in Choreo by WSO2

This project guide you to deploy React(vite) application in Choreo platform which offers many services and works as an Internal Developer Platform to make your life easy.

## ✅ Clone this project and setup it localy
make sure to run "npm run build" which makes the static content for your application. Once you execute the command in the terminal the output will be stored in a 'dist' folder. This is the folder where we should map our static files in the docker container inside the choreo. So the choreo will take care of the rest of the things to run our application.

## ✅ How to make configurations?
If the project has some variable inside .env files. choreo doesn't support to take the data from .env file. so we should provide those data through window configs. So if you use any API key or any other variable kind of thing through .env, make sure to take those from windows configs.

```
##This is how you should add your configurations in choreo platform when deploying.

window.configs = {
    apiUrl: "<paste your service url here>"
}
```

```
##This is how you should access it at the code level in your project. (where you use the configs)

const apiUrl: window?.configs?.apiUrl ? window.configs.apiUrl : "//localhost:8081"

So this uses the apiUrl from the window configs if you provided,
otherwise it redirect to the localhost:8081 where you run your local service.
```

You can add more in the window configs if you have more URLs or variables.

By this way you can configure the variables through windows configs.

🚫 Notice: Make sure to make a config.js file inside the public folder and link that inside script tags in the index.html 

```<script src="config.js"></script>```

No need to put /public/config.js since choreo can identify the public folder.

