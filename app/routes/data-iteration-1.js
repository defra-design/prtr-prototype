module.exports = function(router) {

// Are you responsible for this facility?
router.post('/facilityConfirm', function(request, response) {

	var confirmYourFacility = request.session.data['confirmReporting']
	if (confirmYourFacility == "yes"){
		response.redirect('data-entry/iteration-1/zero-return')
	} else if (confirmYourFacility == "no"){
		response.redirect('data-entry/iteration-1/not-responsible')
	}
})

// Zero return?
router.post('/zeroConfirm', function(request, response) {

	var confirmZero = request.session.data['zeroReturn']
	if (confirmZero == "no"){
		response.redirect('data-entry/iteration-1/confirmation-zero')
	} else if (confirmZero == "yes"){
		response.redirect('data-entry/iteration-1/report')
	}
})

// Below threshold redirect in pollutant releases journey
router.post('/below-threshold', function(request, response) {

	var belowCorrect = request.session.data['belowThreshold']
	if (belowCorrect == "correct"){
		response.redirect('data-entry/iteration-1/releases/amount-lower')
	} else if (belowCorrect == "incorrect"){
		response.redirect('data-entry/iteration-1/releases/amount')
	}
})

// Significantly lower redirect in pollutant releases journey
router.post('/lower-amount', function(request, response) {

	var lower = request.session.data['lowerAmount']
	if (lower == "correct"){
		response.redirect('data-entry/iteration-1/releases/accidental')
	} else if (lower == "incorrect"){
		response.redirect('data-entry/iteration-1/releases/amount')
	}
})

// Data method in pollutant releases journey
router.post('/select-method-release', function(request, response) {

	var dataRelease = request.session.data['pollutantData']
	if (dataRelease == "measurement"){
		response.redirect('data-entry/iteration-1/releases/select-method-measurement')
	} else if (dataRelease == "calculation"){
		response.redirect('data-entry/iteration-1/releases/select-method-calculation')
	} else if (dataRelease == "estimated"){
		response.redirect('data-entry/iteration-1/releases/check-answers')
	}
})

router.post('/select-method-release2', function(request, response) {

	var dataRelease2 = request.session.data['pollutantData2']
	if (dataRelease2 == "measurement"){
		response.redirect('data-entry/iteration-1/releases2/select-method-measurement')
	} else if (dataRelease2 == "calculation"){
		response.redirect('data-entry/iteration-1/releases2/select-method-calculation')
	} else if (dataRelease2 == "estimated"){
		response.redirect('data-entry/iteration-1/releases2/check-answers')
	}
})

// Significantly higher redirect in pollutant transfers journey
router.post('/higher-amount', function(request, response) {

	var higher = request.session.data['higherAmount']
	if (higher == "correct"){
		response.redirect('data-entry/iteration-1/transfers/accidental')
	} else if (higher == "incorrect"){
		response.redirect('data-entry/iteration-1/transfers/amount')
	}
})

// Data method in pollutant transfers journey
router.post('/select-method-transfer', function(request, response) {

	var dataTransfer = request.session.data['pollutantTransferData']
	if (dataTransfer == "measurement"){
		response.redirect('data-entry/iteration-1/transfers/select-method-measurement')
	} else if (dataTransfer == "calculation"){
		response.redirect('data-entry/iteration-1/transfers/select-method-calculation')
	} else if (dataTransfer == "estimated"){
		response.redirect('data-entry/iteration-1/transfers/check-answers')
	}
})

router.post('/select-method-transfer2', function(request, response) {

	var dataTransfer2 = request.session.data['pollutantTransferData2']
	if (dataTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-1/transfers2/select-method-measurement')
	} else if (dataTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-1/transfers2/select-method-calculation')
	} else if (dataTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-1/transfers2/check-answers')
	}
})

// Waste type haz/nonhaz in waste transfer journey
router.post('/waste-type', function(request, response) {

	var dataWasteType = request.session.data['wasteType']
	if (dataWasteType == "Hazardous"){
		response.redirect('data-entry/iteration-1/waste/movement')
	} else if (dataWasteType == "Non-hazardous"){
		response.redirect('data-entry/iteration-1/waste/treatment')
	}
})

router.post('/waste-type2', function(request, response) {

	var dataWasteType2 = request.session.data['wasteType2']
	if (dataWasteType2 == "Hazardous"){
		response.redirect('data-entry/iteration-1/waste2/movement')
	} else if (dataWasteType2 == "Non-hazardous"){
		response.redirect('data-entry/iteration-1/waste2/treatment')
	}
})

// Hazardous within or outside UK in waste transfer journey
router.post('/waste-movement', function(request, response) {

	var dataWasteMove = request.session.data['wasteMovement']
	if (dataWasteMove == "inUK"){
		response.redirect('data-entry/iteration-1/waste/treatment')
	} else if (dataWasteMove == "overseas"){
		response.redirect('data-entry/iteration-1/waste/transport-company-confirm')
	}
})

router.post('/waste-movement2', function(request, response) {

	var dataWasteMove2 = request.session.data['wasteMovement2']
	if (dataWasteMove2 == "inUK"){
		response.redirect('data-entry/iteration-1/waste2/treatment')
	} else if (dataWasteMove2 == "overseas"){
		response.redirect('data-entry/iteration-1/waste2/transport-company-confirm')
	}
})

// Confirm transport company (1 option) in overseas hazardous waste transfer journey
router.post('/confirm-transport-company', function(request, response) {

	var confirmTransport = request.session.data['confimTransportCompany']
	if (confirmTransport == "confirm"){
		response.redirect('data-entry/iteration-1/waste/overseas-site-confirm')
	} else if (confirmTransport == "no"){
		response.redirect('data-entry/iteration-1/waste/transport-company-address')
	}
})

router.post('/confirm-transport-company2', function(request, response) {

	var confirmTransport2 = request.session.data['confimTransportCompany2']
	if (confirmTransport2 == "confirm"){
		response.redirect('data-entry/iteration-1/waste2/overseas-site-confirm')
	} else if (confirmTransport2 == "no"){
		response.redirect('data-entry/iteration-1/waste2/transport-company-address')
	}
})

// Confirm dump site (linked to transport selected) in overseas hazardous waste transfer journey
router.post('/confirm-dump-site', function(request, response) {

	var confirmDumpSite = request.session.data['confimSite']
	if (confirmDumpSite == "confirm"){
		response.redirect('data-entry/iteration-1/waste/treatment')
	} else if (confirmDumpSite == "no"){
		response.redirect('data-entry/iteration-1/waste/overseas-site-address')
	}
})

router.post('/confirm-dump-site2', function(request, response) {

	var confirmDumpSite2 = request.session.data['confimSite2']
	if (confirmDumpSite2 == "confirm"){
		response.redirect('data-entry/iteration-1/waste2/treatment')
	} else if (confirmDumpSite2 == "no"){
		response.redirect('data-entry/iteration-1/waste2/overseas-site-address')
	}
})

// Data method in waste transfer journey
router.post('/select-method-waste', function(request, response) {

	var dataWasteTransfer = request.session.data['wasteData']
	if (dataWasteTransfer == "measurement"){
		response.redirect('data-entry/iteration-1/waste/select-method-measurement')
	} else if (dataWasteTransfer == "calculation"){
		response.redirect('data-entry/iteration-1/waste/select-method-calculation')
	} else if (dataWasteTransfer == "estimated"){
		response.redirect('data-entry/iteration-1/waste/check-answers')
	}
})

router.post('/select-method-waste2', function(request, response) {

	var dataWasteTransfer2 = request.session.data['wasteData2']
	if (dataWasteTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-1/waste2/select-method-measurement')
	} else if (dataWasteTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-1/waste2/select-method-calculation')
	} else if (dataWasteTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-1/waste2/check-answers')
	}
})

// Requesting confidentiality
router.post('/request-confidentiality', function(request, response) {

	var requestingConf = request.session.data['requestConf']
	if (requestingConf == "Yes"){
		response.redirect('data-entry/iteration-1/confidentiality/reason')
	} else if (requestingConf == "No"){
		response.redirect('data-entry/iteration-1/report')
	}
})

// Submit return
router.post('/submit-return', function(request, response) {

	var submitReturn = request.session.data['submitReport']
	if (submitReturn == "Yes"){
		response.redirect('data-entry/iteration-1/confirmation')
	} else if (submitReturn == "No"){
		response.redirect('data-entry/iteration-1/report')
	}
})

  return router;
};