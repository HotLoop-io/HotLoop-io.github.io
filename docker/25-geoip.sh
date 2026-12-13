#!/bin/sh
# Writes the $geo_cc variable that /_geo reads, once, when the container starts (nginx-unprivileged runs every
# /docker-entrypoint.d/*.sh as uid 101, so it writes to /tmp). With the GeoLite2 country database that
# the geoipupdate init container and sidecar keep in /usr/share/GeoIP, $geo_cc is the visitor's ISO country code.
# Without the file (MaxMind unreachable on a first start) every address is ZZ, which /_geo answers as "show the
# cookie bar", so the site still starts and the notice errs toward asking. The module reloads the file by itself
# (auto_reload) when geoipupdate replaces it, so a restart is only needed to go from ZZ to real countries.
DB=/usr/share/GeoIP/GeoLite2-Country.mmdb
if [ -s "$DB" ]; then
  cat > /tmp/geo-cc.conf <<CONF
geoip2 $DB {
    auto_reload 60m;
    \$geo_cc default=ZZ source=\$remote_addr country iso_code;
}
CONF
  echo "geoip: country database found, /_geo answers real countries"
else
  printf 'map $remote_addr $geo_cc { default ZZ; }\n' > /tmp/geo-cc.conf
  echo "geoip: no country database yet, /_geo answers ZZ"
fi
