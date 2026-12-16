module.exports = function(router) {

// Zero return?
router.post('/zeroConfirmI4', function(request, response) {

	var confirmZero = request.session.data['zeroReturn']
	if (confirmZero == "no"){
		response.redirect('data-entry/iteration-4/confirm-zero')
	} else if (confirmZero == "yes"){
		response.redirect('data-entry/iteration-4/confidentiality')
	}
})

// Confirm a zero return
router.post('/zeroDecisionI4', function(request, response) {

	var confirmAZero = request.session.data['zeroConfirmIt']
	if (confirmAZero == "No"){
		response.redirect('data-entry/iteration-4/zero-return')
	} else if (confirmAZero == "Yes"){
		response.redirect('data-entry/iteration-4/confirmation-zero')
	}
})

// Confidentality request?
router.post('/confConfirmI4', function(request, response) {

	var confirmConf = request.session.data['confidential']
	if (confirmConf == "no"){
		response.redirect('data-entry/iteration-4/report')
	} else if (confirmConf == "yes"){
		response.redirect('data-entry/iteration-4/confirm-confidentiality')
	}
})

// Accidental routing in pollutant releases journey
router.post('/accidentalReleaseI4', function(request, response) {

	var wasAccidental = request.session.data['accidentalRelease']
	if (wasAccidental == "Yes"){
		response.redirect('data-entry/iteration-4/releases/accidental')
	} else if (wasAccidental == "No"){
		response.redirect('data-entry/iteration-4/releases/amount-lower')
	}
})

router.post('/accidentalReleaseI42', function(request, response) {

	var wasAccidental2 = request.session.data['accidentalRelease2']
	if (wasAccidental2 == "Yes"){
		response.redirect('data-entry/iteration-4/releases2/accidental')
	} else if (wasAccidental2 == "No"){
		response.redirect('data-entry/iteration-4/releases2/obtain-data')
	}
})

// Significantly lower redirect in pollutant releases journey
router.post('/lower-amountI4', function(request, response) {

	var lower = request.session.data['lowerAmount']
	if (lower == "correct"){
		response.redirect('data-entry/iteration-4/releases/obtain-data')
	} else if (lower == "incorrect"){
		response.redirect('data-entry/iteration-4/releases/amount')
	}
})

// Significantly higher redirect in pollutant releases journey
router.post('/higher-amountI4', function(request, response) {

	var higher = request.session.data['higherAmount']
	if (higher == "correct"){
		response.redirect('data-entry/iteration-4/releases/obtain-data')
	} else if (higher == "incorrect"){
		response.redirect('data-entry/iteration-4/releases/amount')
	}
})



// Data method in pollutant releases journey
router.post('/select-method-releaseI4', function(request, response) {

	var dataRelease = request.session.data['pollutantData']
	if (dataRelease == "measurement"){
		response.redirect('data-entry/iteration-4/releases/select-method-measurement')
	} else if (dataRelease == "calculation"){
		response.redirect('data-entry/iteration-4/releases/select-method-calculation')
	} else if (dataRelease == "estimated"){
		response.redirect('data-entry/iteration-4/releases/check-answers')
	}
})

router.post('/select-method-releaseI42', function(request, response) {

	var dataRelease2 = request.session.data['pollutantData2']
	if (dataRelease2 == "measurement"){
		response.redirect('data-entry/iteration-4/releases2/select-method-measurement')
	} else if (dataRelease2 == "calculation"){
		response.redirect('data-entry/iteration-4/releases2/select-method-calculation')
	} else if (dataRelease2 == "estimated"){
		response.redirect('data-entry/iteration-4/releases2/check-answers')
	}
})

// Accidental routing in pollutant transfers journey
router.post('/accidentalTransferI4', function(request, response) {

	var wasAccidentalTrans = request.session.data['accidentalTransfer']
	if (wasAccidentalTrans == "Yes"){
		response.redirect('data-entry/iteration-4/transfers/accidental')
	} else if (wasAccidentalTrans == "No"){
		response.redirect('data-entry/iteration-4/transfers/amount-higher')
	}
})

router.post('/accidentalTransferI42', function(request, response) {

	var wasAccidentalTrans2 = request.session.data['accidentalTransfer2']
	if (wasAccidentalTrans2 == "Yes"){
		response.redirect('data-entry/iteration-4/transfers2/accidental')
	} else if (wasAccidentalTrans2 == "No"){
		response.redirect('data-entry/iteration-4/transfers2/obtain-data')
	}
})

// Significantly higher redirect in pollutant transfers journey
router.post('/higher-amount-transferI4', function(request, response) {

	var higherTrans = request.session.data['higherAmountTrans']
	if (higherTrans == "correct"){
		response.redirect('data-entry/iteration-4/transfers/obtain-data')
	} else if (higherTrans == "incorrect"){
		response.redirect('data-entry/iteration-4/transfers/amount')
	}
})

// Significantly higher redirect in pollutant transfers journey
router.post('/lower-amount-transferI4', function(request, response) {

	var lowerTrans = request.session.data['lowerAmountTrans']
	if (lowerTrans == "correct"){
		response.redirect('data-entry/iteration-4/transfers/obtain-data')
	} else if (lowerTrans == "incorrect"){
		response.redirect('data-entry/iteration-4/transfers/amount')
	}
})

// Data method in pollutant transfers journey
router.post('/select-method-transferI4', function(request, response) {

	var dataTransfer = request.session.data['pollutantTransferData']
	if (dataTransfer == "measurement"){
		response.redirect('data-entry/iteration-4/transfers/select-method-measurement')
	} else if (dataTransfer == "calculation"){
		response.redirect('data-entry/iteration-4/transfers/select-method-calculation')
	} else if (dataTransfer == "estimated"){
		response.redirect('data-entry/iteration-4/transfers/check-answers')
	}
})

router.post('/select-method-transferI42', function(request, response) {

	var dataTransfer2 = request.session.data['pollutantTransferData2']
	if (dataTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-4/transfers2/select-method-measurement')
	} else if (dataTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-4/transfers2/select-method-calculation')
	} else if (dataTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-4/transfers2/check-answers')
	}
})

// Waste type haz/nonhaz in waste transfer journey
router.post('/waste-typeI4', function(request, response) {

	var dataWasteType = request.session.data['wasteType']
	if (dataWasteType == "Hazardous"){
		response.redirect('data-entry/iteration-4/waste/movement')
	} else if (dataWasteType == "Non-hazardous"){
		response.redirect('data-entry/iteration-4/waste/treatment')
	}
})

router.post('/waste-typeI42', function(request, response) {

	var dataWasteType2 = request.session.data['wasteType2']
	if (dataWasteType2 == "Hazardous"){
		response.redirect('data-entry/iteration-4/waste2/movement')
	} else if (dataWasteType2 == "Non-hazardous"){
		response.redirect('data-entry/iteration-4/waste2/treatment')
	}
})

// Hazardous within or outside UK in waste transfer journey
router.post('/waste-movementI4', function(request, response) {

	var dataWasteMove = request.session.data['wasteMovement']
	if (dataWasteMove == "inUK"){
		response.redirect('data-entry/iteration-4/waste/treatment')
	} else if (dataWasteMove == "overseas"){
		response.redirect('data-entry/iteration-4/waste/transport-company-confirm')
	}
})

router.post('/waste-movementI42', function(request, response) {

	var dataWasteMove2 = request.session.data['wasteMovement2']
	if (dataWasteMove2 == "inUK"){
		response.redirect('data-entry/iteration-4/waste2/treatment')
	} else if (dataWasteMove2 == "overseas"){
		response.redirect('data-entry/iteration-4/waste2/transport-company-confirm')
	}
})

// Confirm transport company (1 option) in overseas hazardous waste transfer journey
router.post('/confirm-transport-companyI4', function(request, response) {

	var confirmTransport = request.session.data['confimTransportCompany']
	if (confirmTransport == "confirm"){
		response.redirect('data-entry/iteration-4/waste/overseas-site-confirm')
	} else if (confirmTransport == "no"){
		response.redirect('data-entry/iteration-4/waste/transport-company-address')
	}
})

router.post('/confirm-transport-companyI42', function(request, response) {

	var confirmTransport2 = request.session.data['confimTransportCompany2']
	if (confirmTransport2 == "confirm"){
		response.redirect('data-entry/iteration-4/waste2/overseas-site-confirm')
	} else if (confirmTransport2 == "no"){
		response.redirect('data-entry/iteration-4/waste2/transport-company-address')
	}
})

// Confirm dump site (linked to transport selected) in overseas hazardous waste transfer journey
router.post('/confirm-dump-siteI4', function(request, response) {

	var confirmDumpSite = request.session.data['confimSite']
	if (confirmDumpSite == "confirm"){
		response.redirect('data-entry/iteration-4/waste/treatment')
	} else if (confirmDumpSite == "no"){
		response.redirect('data-entry/iteration-4/waste/overseas-site-address')
	}
})

router.post('/confirm-dump-siteI42', function(request, response) {

	var confirmDumpSite2 = request.session.data['confimSite2']
	if (confirmDumpSite2 == "confirm"){
		response.redirect('data-entry/iteration-4/waste2/treatment')
	} else if (confirmDumpSite2 == "no"){
		response.redirect('data-entry/iteration-4/waste2/overseas-site-address')
	}
})

// Significantly lower redirect in waste journey
router.post('/lower-amount-wasteI4', function(request, response) {

	var lowerWaste = request.session.data['lowerAmountWaste']
	if (lowerWaste == "correct"){
		response.redirect('data-entry/iteration-4/waste/obtain-data')
	} else if (lowerWaste == "incorrect"){
		response.redirect('data-entry/iteration-4/waste/amount')
	}
})

// Significantly higher redirect in waste journey
router.post('/higher-amount-wasteI4', function(request, response) {

	var higherWaste = request.session.data['higherAmountWaste']
	if (higherWaste == "correct"){
		response.redirect('data-entry/iteration-4/waste/obtain-data')
	} else if (higherWaste == "incorrect"){
		response.redirect('data-entry/iteration-4/waste/amount')
	}
})

// Data method in waste transfer journey
router.post('/select-method-wasteI4', function(request, response) {

	var dataWasteTransfer = request.session.data['wasteData']
	if (dataWasteTransfer == "measurement"){
		response.redirect('data-entry/iteration-4/waste/select-method-measurement')
	} else if (dataWasteTransfer == "calculation"){
		response.redirect('data-entry/iteration-4/waste/select-method-calculation')
	} else if (dataWasteTransfer == "estimated"){
		response.redirect('data-entry/iteration-4/waste/check-answers')
	}
})

router.post('/select-method-wasteI42', function(request, response) {

	var dataWasteTransfer2 = request.session.data['wasteData2']
	if (dataWasteTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-4/waste2/select-method-measurement')
	} else if (dataWasteTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-4/waste2/select-method-calculation')
	} else if (dataWasteTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-4/waste2/check-answers')
	}
})


// Submit return
router.post('/submit-returnI4', function(request, response) {

	var submitReturn = request.session.data['submitReport']
	if (submitReturn == "Yes"){
		response.redirect('data-entry/iteration-4/confirmation')
	} else if (submitReturn == "No"){
		response.redirect('data-entry/iteration-4/report')
	}
})

}