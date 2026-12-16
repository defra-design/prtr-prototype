//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

const dataEntry1Routes = require('./routes/data-iteration-1')
const dataEntry2Routes = require('./routes/data-iteration-2')
const dataEntry3Routes = require('./routes/data-iteration-3')
const dataEntry4Routes = require('./routes/data-iteration-4')

// Register each version's routes
dataEntry1Routes(router)
dataEntry2Routes(router)
dataEntry3Routes(router)
dataEntry4Routes(router)

module.exports = router

// Logging session data  
  
  router.use((req, res, next) => {    
      const log = {  
        method: req.method,  
        url: req.originalUrl,  
        data: req.session.data  
      }  
      console.log(JSON.stringify(log, null, 2))  
     
    next()  
  }) 

// Add your routes here

// CONTACT COLLECTION
// About you redirect
router.post('/aboutYouRedirect', function(request, response) {

	var yourRole = request.session.data['aboutYou']
	if (yourRole == "Yes, I am a regulator"){
		response.redirect("contact-collection/iteration-1/using-consultant.html")
	} else if (yourRole == "No, I am not responsible for PRTR data at my local authority"){
		response.redirect("contact-collection/iteration-1/select-authority.html")
	} else if (yourRole == "No, I am a consultant reviewing data on behalf of a local authority"){
		response.redirect("contact-collection/iteration-1/consulting.html")
	}
})

// Do you know Regulators redirect
router.post('/whoRedirect', function(request, response) {

	var whoRegulators = request.session.data['whoAreRegulators']
	if (whoRegulators == "Yes"){
		response.redirect("contact-collection/iteration-1/how-many-regulators.html")
	} else if (whoRegulators == "No"){
		response.redirect("contact-collection/iteration-1/not-regulator-confirmation.html")
	}
})

// Using a consultant redirect
router.post('/usingConsultantRedirect', function(request, response) {

	var usingCons = request.session.data['regUsingConsultant']
	if (usingCons == "Yes"){
		response.redirect("contact-collection/iteration-1/your-consultant.html")
	} else {
		response.redirect("contact-collection/iteration-1/check-answers.html")
	}
})

// Submit info redirect
router.post('/contactConfirmation', function(request, response) {

	var finished = request.session.data['submitContact']
	if (finished == "Yes"){
		response.redirect("contact-collection/iteration-1/confirmation.html")
	} else {
		response.redirect("contact-collection/iteration-1/operators.html")
	}
})

// PUBLIC WEBSITE
// Search type redirect - initial design
router.post('/search-type', function(request, response) {

	var searchselection = request.session.data['searchFacility']
	if (searchselection == "location"){
		response.redirect("public/iteration-2/location-search.html")
	} else if (searchselection == "facility"){
		response.redirect("public/iteration-2/facility-search.html")
	} else if (searchselection == "region"){
		response.redirect("public/iteration-2/county-search.html")
	} else if (searchselection == "river"){
		response.redirect("public/iteration-2/river-basin-search.html")
	}
})

