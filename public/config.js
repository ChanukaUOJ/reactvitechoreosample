// When you want to use the sensitive data (like in the .env) you can use like in the below.

// ex :
// const apiUrl = window?.configs?.apiUrl ? window.configs.apiUrl : "/"

// When you promot the service in the Choreo make sure to configure the configs like:

// window.configs = {
//     apiUrl: "<your url>"
// }