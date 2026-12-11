<?xml version="1.0"?>

<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">

<html>
<body style="font-family:Arial;background:black;color:white;">
<h1>HRS Booking Report</h1>

<table border="1" style="width:100%">
<tr>
<th>Name</th>
<th>Email</th>
<th>Phone</th>
<th>Room</th>
<th>Payment</th>
</tr>

<xsl:for-each select="bookings/booking">
<tr>
<td><xsl:value-of select="firstName"/> <xsl:value-of select="lastName"/></td>
<td><xsl:value-of select="email"/></td>
<td><xsl:value-of select="phone"/></td>
<td><xsl:value-of select="roomType"/></td>
<td><xsl:value-of select="payment"/></td>
</tr>
</xsl:for-each>

</table>
</body>
</html>

</xsl:template>
</xsl:stylesheet>