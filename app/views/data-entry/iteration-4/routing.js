module.exports = () => {
  const govukPrototypeKit = require('govuk-prototype-kit');
  const subRouter = govukPrototypeKit.requests.setupRouter();

  subRouter.use((req, res, next) => {
    const originalRedirect = res.redirect;
    res.redirect = function(url) {
      if (url.startsWith('/') && !url.startsWith(req.baseUrl)) {
        url = req.baseUrl + url;
      }

      return originalRedirect.call(this, url);
    };

    next();
  });


// Are you responsible for this facility?
subRouter.post('/facilityConfirm', function(request, response) {

	var confirmYourFacility = request.session.data['confirmReporting']
	if (confirmYourFacility == "yes"){
		response.redirect("data-entry/iteration-4/zero-return.html")
	} else if (confirmYourFacility == "no"){
		response.redirect("data-entry/iteration-4/not-responsible.html")
	}
})

// Zero return?
subRouter.post('/zeroConfirm', function(request, response) {

	var confirmZero = request.session.data['zeroReturn']
	if (confirmZero == "no"){
		response.redirect("data-entry/iteration-4/confirm-zero.html")
	} else if (confirmZero == "yes"){
		response.redirect("data-entry/iteration-4/confidentiality.html")
	}
})

// Confirm a zero return
subRouter.post('/zeroDecision', function(request, response) {

	var confirmAZero = request.session.data['zeroConfirmIt']
	if (confirmAZero == "No"){
		response.redirect("data-entry/iteration-4/zero-return.html")
	} else if (confirmAZero == "Yes"){
		response.redirect("data-entry/iteration-4/confirmation-zero.html")
	}
})

// Confidentality request?
subRouter.post('/confConfirm', function(request, response) {

	var confirmConf = request.session.data['confidential']
	if (confirmConf == "no"){
		response.redirect("data-entry/iteration-4/report.html")
	} else if (confirmConf == "yes"){
		response.redirect("data-entry/iteration-4/confidentiality-offline.html")
	}
})

// Below threshold redirect in pollutant releases journey
subRouter.post('/below-threshold', function(request, response) {

	var belowCorrect = request.session.data['belowThreshold']
	if (belowCorrect == "correct"){
		response.redirect("data-entry/iteration-4/releases/amount-lower.html")
	} else if (belowCorrect == "incorrect"){
		response.redirect("data-entry/iteration-4/releases/amount.html")
	}
})

// Accidental routing in pollutant releases journey
subRouter.post('/accidentalRelease1', function(request, response) {

	var wasAccidental = request.session.data['accidentalRelease']
	if (wasAccidental == "Yes"){
		response.redirect("data-entry/iteration-4/releases/accidental.html")
	} else if (wasAccidental == "No"){
		response.redirect("data-entry/iteration-4/releases/amount-lower.html")
	}
})

subRouter.post('/accidentalRelease2', function(request, response) {

	var wasAccidental2 = request.session.data['accidentalRelease2']
	if (wasAccidental2 == "Yes"){
		response.redirect("data-entry/iteration-4/releases2/accidental.html")
	} else if (wasAccidental2 == "No"){
		response.redirect("data-entry/iteration-4/releases2/obtain-data.html")
	}
})

// Significantly lower redirect in pollutant releases journey
subRouter.post('/lower-amount', function(request, response) {

	var lower = request.session.data['lowerAmount']
	if (lower == "correct"){
		response.redirect("data-entry/iteration-4/releases/obtain-data.html")
	} else if (lower == "incorrect"){
		response.redirect("data-entry/iteration-4/releases/amount.html")
	}
})

// Significantly higher redirect in pollutant releases journey
subRouter.post('/higher-amount', function(request, response) {

	var higher = request.session.data['higherAmount']
	if (higher == "correct"){
		response.redirect("data-entry/iteration-4/releases/obtain-data.html")
	} else if (higher == "incorrect"){
		response.redirect("data-entry/iteration-4/releases/amount.html")
	}
})



// Data method in pollutant releases journey
subRouter.post('/select-method-release', function(request, response) {

	var dataRelease = request.session.data['pollutantData']
	if (dataRelease == "measurement"){
		response.redirect("data-entry/iteration-4/releases/select-method-measurement.html")
	} else if (dataRelease == "calculation"){
		response.redirect("data-entry/iteration-4/releases/select-method-calculation.html")
	} else if (dataRelease == "estimated"){
		response.redirect("data-entry/iteration-4/releases/check-answers.html")
	}
})

subRouter.post('/select-method-release2', function(request, response) {

	var dataRelease2 = request.session.data['pollutantData2']
	if (dataRelease2 == "measurement"){
		response.redirect("data-entry/iteration-4/releases2/select-method-measurement.html")
	} else if (dataRelease2 == "calculation"){
		response.redirect("data-entry/iteration-4/releases2/select-method-calculation.html")
	} else if (dataRelease2 == "estimated"){
		response.redirect("data-entry/iteration-4/releases2/check-answers.html")
	}
})

// Accidental routing in pollutant transfers journey
subRouter.post('/accidentalTransfer1', function(request, response) {

	var wasAccidentalTrans = request.session.data['accidentalTransfer']
	if (wasAccidentalTrans == "Yes"){
		response.redirect("data-entry/iteration-4/transfers/accidental.html")
	} else if (wasAccidentalTrans == "No"){
		response.redirect("data-entry/iteration-4/transfers/amount-higher.html")
	}
})

subRouter.post('/accidentalTransfer2', function(request, response) {

	var wasAccidentalTrans2 = request.session.data['accidentalTransfer2']
	if (wasAccidentalTrans2 == "Yes"){
		response.redirect("data-entry/iteration-4/transfers2/accidental.html")
	} else if (wasAccidentalTrans2 == "No"){
		response.redirect("data-entry/iteration-4/transfers2/obtain-data.html")
	}
})

// Significantly higher redirect in pollutant transfers journey
subRouter.post('/higher-amount-transfer', function(request, response) {

	var higherTrans = request.session.data['higherAmountTrans']
	if (higherTrans == "correct"){
		response.redirect("data-entry/iteration-4/transfers/obtain-data.html")
	} else if (higherTrans == "incorrect"){
		response.redirect("data-entry/iteration-4/transfers/amount.html")
	}
})

// Significantly higher redirect in pollutant transfers journey
subRouter.post('/lower-amount-transfer', function(request, response) {

	var lowerTrans = request.session.data['lowerAmountTrans']
	if (lowerTrans == "correct"){
		response.redirect("data-entry/iteration-4/transfers/obtain-data.html")
	} else if (lowerTrans == "incorrect"){
		response.redirect("data-entry/iteration-4/transfers/amount.html")
	}
})

// Data method in pollutant transfers journey
subRouter.post('/select-method-transfer', function(request, response) {

	var dataTransfer = request.session.data['pollutantTransferData']
	if (dataTransfer == "measurement"){
		response.redirect("data-entry/iteration-4/transfers/select-method-measurement.html")
	} else if (dataTransfer == "calculation"){
		response.redirect("data-entry/iteration-4/transfers/select-method-calculation.html")
	} else if (dataTransfer == "estimated"){
		response.redirect("data-entry/iteration-4/transfers/check-answers.html")
	}
})

subRouter.post('/select-method-transfer2', function(request, response) {

	var dataTransfer2 = request.session.data['pollutantTransferData2']
	if (dataTransfer2 == "measurement"){
		response.redirect("data-entry/iteration-4/transfers2/select-method-measurement.html")
	} else if (dataTransfer2 == "calculation"){
		response.redirect("data-entry/iteration-4/transfers2/select-method-calculation.html")
	} else if (dataTransfer2 == "estimated"){
		response.redirect("data-entry/iteration-4/transfers2/check-answers.html")
	}
})

// Waste type haz/nonhaz in waste transfer journey
subRouter.post('/waste-type', function(request, response) {

	var dataWasteType = request.session.data['wasteType']
	if (dataWasteType == "Hazardous"){
		response.redirect("data-entry/iteration-4/waste/movement.html")
	} else if (dataWasteType == "Non-hazardous"){
		response.redirect("data-entry/iteration-4/waste/treatment.html")
	}
})

subRouter.post('/waste-type2', function(request, response) {

	var dataWasteType2 = request.session.data['wasteType2']
	if (dataWasteType2 == "Hazardous"){
		response.redirect("data-entry/iteration-4/waste2/movement.html")
	} else if (dataWasteType2 == "Non-hazardous"){
		response.redirect("data-entry/iteration-4/waste2/treatment.html")
	}
})

// Hazardous within or outside UK in waste transfer journey
subRouter.post('/waste-movement', function(request, response) {

	var dataWasteMove = request.session.data['wasteMovement']
	if (dataWasteMove == "inUK"){
		response.redirect("data-entry/iteration-4/waste/treatment.html")
	} else if (dataWasteMove == "overseas"){
		response.redirect("data-entry/iteration-4/waste/transport-company-confirm.html")
	}
})

subRouter.post('/waste-movement2', function(request, response) {

	var dataWasteMove2 = request.session.data['wasteMovement2']
	if (dataWasteMove2 == "inUK"){
		response.redirect("data-entry/iteration-4/waste2/treatment.html")
	} else if (dataWasteMove2 == "overseas"){
		response.redirect("data-entry/iteration-4/waste2/transport-company-confirm.html")
	}
})

// Confirm transport company (1 option) in overseas hazardous waste transfer journey
subRouter.post('/confirm-transport-company', function(request, response) {

	var confirmTransport = request.session.data['confimTransportCompany']
	if (confirmTransport == "confirm"){
		response.redirect("data-entry/iteration-4/waste/overseas-site-confirm.html")
	} else if (confirmTransport == "no"){
		response.redirect("data-entry/iteration-4/waste/transport-company-address.html")
	}
})

subRouter.post('/confirm-transport-company2', function(request, response) {

	var confirmTransport2 = request.session.data['confimTransportCompany2']
	if (confirmTransport2 == "confirm"){
		response.redirect("data-entry/iteration-4/waste2/overseas-site-confirm.html")
	} else if (confirmTransport2 == "no"){
		response.redirect("data-entry/iteration-4/waste2/transport-company-address.html")
	}
})

// Confirm dump site (linked to transport selected) in overseas hazardous waste transfer journey
subRouter.post('/confirm-dump-site', function(request, response) {

	var confirmDumpSite = request.session.data['confimSite']
	if (confirmDumpSite == "confirm"){
		response.redirect("data-entry/iteration-4/waste/treatment.html")
	} else if (confirmDumpSite == "no"){
		response.redirect("data-entry/iteration-4/waste/overseas-site-address.html")
	}
})

subRouter.post('/confirm-dump-site2', function(request, response) {

	var confirmDumpSite2 = request.session.data['confimSite2']
	if (confirmDumpSite2 == "confirm"){
		response.redirect("data-entry/iteration-4/waste2/treatment.html")
	} else if (confirmDumpSite2 == "no"){
		response.redirect("data-entry/iteration-4/waste2/overseas-site-address.html")
	}
})

// Significantly lower redirect in waste journey
subRouter.post('/lower-amount-waste', function(request, response) {

	var lowerWaste = request.session.data['lowerAmountWaste']
	if (lowerWaste == "correct"){
		response.redirect("data-entry/iteration-4/waste/obtain-data.html")
	} else if (lowerWaste == "incorrect"){
		response.redirect("data-entry/iteration-4/waste/amount.html")
	}
})

// Significantly higher redirect in waste journey
subRouter.post('/higher-amount-waste', function(request, response) {

	var higherWaste = request.session.data['higherAmountWaste']
	if (higherWaste == "correct"){
		response.redirect("data-entry/iteration-4/waste/obtain-data.html")
	} else if (higherWaste == "incorrect"){
		response.redirect("data-entry/iteration-4/waste/amount.html")
	}
})

// Data method in waste transfer journey
subRouter.post('/select-method-waste', function(request, response) {

	var dataWasteTransfer = request.session.data['wasteData']
	if (dataWasteTransfer == "measurement"){
		response.redirect("data-entry/iteration-4/waste/select-method-measurement.html")
	} else if (dataWasteTransfer == "calculation"){
		response.redirect("data-entry/iteration-4/waste/select-method-calculation.html")
	} else if (dataWasteTransfer == "estimated"){
		response.redirect("data-entry/iteration-4/waste/check-answers.html")
	}
})

subRouter.post('/select-method-waste2', function(request, response) {

	var dataWasteTransfer2 = request.session.data['wasteData2']
	if (dataWasteTransfer2 == "measurement"){
		response.redirect("data-entry/iteration-4/waste2/select-method-measurement.html")
	} else if (dataWasteTransfer2 == "calculation"){
		response.redirect("data-entry/iteration-4/waste2/select-method-calculation.html")
	} else if (dataWasteTransfer2 == "estimated"){
		response.redirect("data-entry/iteration-4/waste2/check-answers.html")
	}
})

// Requesting confidentiality
subRouter.post('/request-confidentiality', function(request, response) {

	var requestingConf = request.session.data['requestConf']
	if (requestingConf == "Yes"){
		response.redirect("data-entry/iteration-4/confidentiality/reason")
	} else if (requestingConf == "No"){
		response.redirect("data-entry/iteration-4/report")
	}
})

// Submit return
subRouter.post('/submit-return', function(request, response) {

	var submitReturn = request.session.data['submitReport']
	if (submitReturn == "Yes"){
		response.redirect("data-entry/iteration-4/confirmation")
	} else if (submitReturn == "No"){
		response.redirect("data-entry/iteration-4/report")
	}
})

  return subRouter;
};