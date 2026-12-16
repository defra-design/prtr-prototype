module.exports = function(router) {

// Accidental routing in pollutant releases journey
router.post('/accidentalReleaseI3', function(request, response) {

	var wasAccidental = request.session.data['accidentalRelease']
	if (wasAccidental == "Yes"){
		response.redirect('data-entry/iteration-3/releases/accidental')
	} else if (wasAccidental == "No"){
		response.redirect('data-entry/iteration-3/releases/amount-lower')
	}
})

router.post('/accidentalReleaseI32', function(request, response) {

	var wasAccidental2 = request.session.data['accidentalRelease2']
	if (wasAccidental2 == "Yes"){
		response.redirect('data-entry/iteration-3/releases2/accidental')
	} else if (wasAccidental2 == "No"){
		response.redirect('data-entry/iteration-3/releases2/obtain-data')
	}
})

// Significantly lower redirect in pollutant releases journey
router.post('/lower-amountI3', function(request, response) {

	var lower = request.session.data['lowerAmount']
	if (lower == "correct"){
		response.redirect('data-entry/iteration-3/releases/obtain-data')
	} else if (lower == "incorrect"){
		response.redirect('data-entry/iteration-3/releases/amount')
	}
})

// Significantly higher redirect in pollutant releases journey
router.post('/higher-amountI3', function(request, response) {

	var higher = request.session.data['higherAmount']
	if (higher == "correct"){
		response.redirect('data-entry/iteration-3/releases/obtain-data')
	} else if (higher == "incorrect"){
		response.redirect('data-entry/iteration-3/releases/amount')
	}
})



// Data method in pollutant releases journey
router.post('/select-method-releaseI3', function(request, response) {

	var dataRelease = request.session.data['pollutantData']
	if (dataRelease == "measurement"){
		response.redirect('data-entry/iteration-3/releases/select-method-measurement')
	} else if (dataRelease == "calculation"){
		response.redirect('data-entry/iteration-3/releases/select-method-calculation')
	} else if (dataRelease == "estimated"){
		response.redirect('data-entry/iteration-3/releases/check-answers')
	}
})

router.post('/select-method-releaseI32', function(request, response) {

	var dataRelease2 = request.session.data['pollutantData2']
	if (dataRelease2 == "measurement"){
		response.redirect('data-entry/iteration-3/releases2/select-method-measurement')
	} else if (dataRelease2 == "calculation"){
		response.redirect('data-entry/iteration-3/releases2/select-method-calculation')
	} else if (dataRelease2 == "estimated"){
		response.redirect('data-entry/iteration-3/releases2/check-answers')
	}
})

// Accidental routing in pollutant transfers journey
router.post('/accidentalTransferI3', function(request, response) {

	var wasAccidentalTrans = request.session.data['accidentalTransfer']
	if (wasAccidentalTrans == "Yes"){
		response.redirect('data-entry/iteration-3/transfers/accidental')
	} else if (wasAccidentalTrans == "No"){
		response.redirect('data-entry/iteration-3/transfers/amount-higher')
	}
})

router.post('/accidentalTransferI32', function(request, response) {

	var wasAccidentalTrans2 = request.session.data['accidentalTransfer2']
	if (wasAccidentalTrans2 == "Yes"){
		response.redirect('data-entry/iteration-3/transfers2/accidental')
	} else if (wasAccidentalTrans2 == "No"){
		response.redirect('data-entry/iteration-3/transfers2/obtain-data')
	}
})

// Significantly higher redirect in pollutant transfers journey
router.post('/higher-amount-transferI3', function(request, response) {

	var higherTrans = request.session.data['higherAmountTrans']
	if (higherTrans == "correct"){
		response.redirect('data-entry/iteration-3/transfers/obtain-data')
	} else if (higherTrans == "incorrect"){
		response.redirect('data-entry/iteration-3/transfers/amount')
	}
})

// Significantly higher redirect in pollutant transfers journey
router.post('/lower-amount-transferI3', function(request, response) {

	var lowerTrans = request.session.data['lowerAmountTrans']
	if (lowerTrans == "correct"){
		response.redirect('data-entry/iteration-3/transfers/obtain-data')
	} else if (lowerTrans == "incorrect"){
		response.redirect('data-entry/iteration-3/transfers/amount')
	}
})

// Data method in pollutant transfers journey
router.post('/select-method-transferI3', function(request, response) {

	var dataTransfer = request.session.data['pollutantTransferData']
	if (dataTransfer == "measurement"){
		response.redirect('data-entry/iteration-3/transfers/select-method-measurement')
	} else if (dataTransfer == "calculation"){
		response.redirect('data-entry/iteration-3/transfers/select-method-calculation')
	} else if (dataTransfer == "estimated"){
		response.redirect('data-entry/iteration-3/transfers/check-answers')
	}
})

router.post('/select-method-transferI32', function(request, response) {

	var dataTransfer2 = request.session.data['pollutantTransferData2']
	if (dataTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-3/transfers2/select-method-measurement')
	} else if (dataTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-3/transfers2/select-method-calculation')
	} else if (dataTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-3/transfers2/check-answers')
	}
})

// Waste type haz/nonhaz in waste transfer journey
router.post('/waste-typeI3', function(request, response) {

	var dataWasteType = request.session.data['wasteType']
	if (dataWasteType == "Hazardous"){
		response.redirect('data-entry/iteration-3/waste/movement')
	} else if (dataWasteType == "Non-hazardous"){
		response.redirect('data-entry/iteration-3/waste/treatment')
	}
})

router.post('/waste-typeI32', function(request, response) {

	var dataWasteType2 = request.session.data['wasteType2']
	if (dataWasteType2 == "Hazardous"){
		response.redirect('data-entry/iteration-3/waste2/movement')
	} else if (dataWasteType2 == "Non-hazardous"){
		response.redirect('data-entry/iteration-3/waste2/treatment')
	}
})

// Hazardous within or outside UK in waste transfer journey
router.post('/waste-movementI3', function(request, response) {

	var dataWasteMove = request.session.data['wasteMovement']
	if (dataWasteMove == "inUK"){
		response.redirect('data-entry/iteration-3/waste/treatment')
	} else if (dataWasteMove == "overseas"){
		response.redirect('data-entry/iteration-3/waste/transport-company-address')
	}
})

router.post('/waste-movementI32', function(request, response) {

	var dataWasteMove2 = request.session.data['wasteMovement2']
	if (dataWasteMove2 == "inUK"){
		response.redirect('data-entry/iteration-3/waste2/treatment')
	} else if (dataWasteMove2 == "overseas"){
		response.redirect('data-entry/iteration-3/waste2/transport-company-address')
	}
})

// Confirm transport company (1 option) in overseas hazardous waste transfer journey
router.post('/confirm-transport-companyI3', function(request, response) {

	var confirmTransport = request.session.data['confimTransportCompany']
	if (confirmTransport == "confirm"){
		response.redirect('data-entry/iteration-3/waste/overseas-site-confirm')
	} else if (confirmTransport == "no"){
		response.redirect('data-entry/iteration-3/waste/transport-company-address')
	}
})

router.post('/confirm-transport-companyI32', function(request, response) {

	var confirmTransport2 = request.session.data['confimTransportCompany2']
	if (confirmTransport2 == "confirm"){
		response.redirect('data-entry/iteration-3/waste2/overseas-site-confirm')
	} else if (confirmTransport2 == "no"){
		response.redirect('data-entry/iteration-3/waste2/transport-company-address')
	}
})

// Confirm dump site (linked to transport selected) in overseas hazardous waste transfer journey
router.post('/confirm-dump-siteI3', function(request, response) {

	var confirmDumpSite = request.session.data['confimSite']
	if (confirmDumpSite == "confirm"){
		response.redirect('data-entry/iteration-3/waste/treatment')
	} else if (confirmDumpSite == "no"){
		response.redirect('data-entry/iteration-3/waste/overseas-site-address')
	}
})

router.post('/confirm-dump-siteI32', function(request, response) {

	var confirmDumpSite2 = request.session.data['confimSite2']
	if (confirmDumpSite2 == "confirm"){
		response.redirect('data-entry/iteration-3/waste2/treatment')
	} else if (confirmDumpSite2 == "no"){
		response.redirect('data-entry/iteration-3/waste2/overseas-site-address')
	}
})

// Significantly lower redirect in waste journey
router.post('/lower-amount-wasteI3', function(request, response) {

	var lowerWaste = request.session.data['lowerAmountWaste']
	if (lowerWaste == "correct"){
		response.redirect('data-entry/iteration-3/waste/obtain-data')
	} else if (lowerWaste == "incorrect"){
		response.redirect('data-entry/iteration-3/waste/amount')
	}
})

// Significantly higher redirect in waste journey
router.post('/higher-amount-wasteI3', function(request, response) {

	var higherWaste = request.session.data['higherAmountWaste']
	if (higherWaste == "correct"){
		response.redirect('data-entry/iteration-3/waste/obtain-data')
	} else if (higherWaste == "incorrect"){
		response.redirect('data-entry/iteration-3/waste/amount')
	}
})

// Data method in waste transfer journey
router.post('/select-method-wasteI3', function(request, response) {

	var dataWasteTransfer = request.session.data['wasteData']
	if (dataWasteTransfer == "measurement"){
		response.redirect('data-entry/iteration-3/waste/select-method-measurement')
	} else if (dataWasteTransfer == "calculation"){
		response.redirect('data-entry/iteration-3/waste/select-method-calculation')
	} else if (dataWasteTransfer == "estimated"){
		response.redirect('data-entry/iteration-3/waste/check-answers')
	}
})

router.post('/select-method-wasteI32', function(request, response) {

	var dataWasteTransfer2 = request.session.data['wasteData2']
	if (dataWasteTransfer2 == "measurement"){
		response.redirect('data-entry/iteration-3/waste2/select-method-measurement')
	} else if (dataWasteTransfer2 == "calculation"){
		response.redirect('data-entry/iteration-3/waste2/select-method-calculation')
	} else if (dataWasteTransfer2 == "estimated"){
		response.redirect('data-entry/iteration-3/waste2/check-answers')
	}
})

// Submit return
router.post('/submit-returnI3', function(request, response) {

	var submitReturn = request.session.data['submitReport']
	if (submitReturn == "Yes"){
		response.redirect('data-entry/iteration-3/confirmation')
	} else if (submitReturn == "No"){
		response.redirect('data-entry/iteration-3/report')
	}
})

}