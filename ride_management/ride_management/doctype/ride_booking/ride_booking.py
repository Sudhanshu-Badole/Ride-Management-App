# Copyright (c) 2025, Sudhanshu Badole and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class RideBooking(Document):
	
	def validate(self):
		self.calculate_amount()

	def calculate_amount(self):
		grand_total = 0
		grand_total = self.price_per_km * self.estimated_km
		for item in self.services:
			grand_total += item.amount
		self.total_amount = grand_total
