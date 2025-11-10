const validateEmail = (email) => {
  const regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
  return regex.test(email)
}

// Password strength validation
const validatePassword = (password) => {
  return password && password.length >= 6
}

// Username validation
const validateUsername = (username) => {
  return username && username.length >= 3 && username.length <= 30
}

const validateDiseaseData = (data) => {
  const requiredFields = ["diseaseName", "date", "totalCases", "newCases"]
  return requiredFields.every((field) => field in data)
}

module.exports = {
  validateEmail,
  validatePassword,
  validateUsername,
  validateDiseaseData,
}
