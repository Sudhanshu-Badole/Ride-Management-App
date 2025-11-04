// Copyright (c) 2025, Sudhanshu Badole and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Booking", {
	// refresh(frm) {
        

	// },
    price_per_km(frm) {
        calculate_amount(frm);
    },
    estimated_km(frm) {
        calculate_amount(frm);
    },

});

function calculate_amount(frm) {
    let grand_total = 0;
    grand_total = frm.doc.price_per_km * frm.doc.estimated_km;
    frm.doc.services.forEach(function(item) {
        grand_total += item.amount;
    });
    frm.set_value("total_amount", grand_total);
}

frappe.ui.form.on("Ride Add On", {
    amount(frm, cdt, cdn) {
        calculate_amount(frm);
    },

    services_add(frm) {
        console.log("add");
        calculate_amount(frm);
    },
    services_remove(frm) {
        console.log("remove");
        
        calculate_amount(frm);
    }
});