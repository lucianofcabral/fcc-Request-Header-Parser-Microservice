function getWhoami(req, res) {
    const ipaddress = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const language = req.headers['accept-language'].split(',')[0];
    const software = req.headers['user-agent'];

    res.json({
        ipaddress: ipaddress,
        language: language,
        software: software
    });
}

module.exports = { getWhoami };