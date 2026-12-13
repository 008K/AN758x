# SPDX-License-Identifier: GPL-2.0-only

include $(TOPDIR)/rules.mk

PKG_NAME:=xray-tproxy
PKG_VERSION:=1.0.0
PKG_RELEASE:=2
PKG_LICENSE:=GPL-2.0-only
PKG_MAINTAINER:=an7581 <an7581@hotmail.com>

include $(INCLUDE_DIR)/package.mk

define Package/xray-tproxy
  SECTION:=net
  CATEGORY:=Network
  SUBMENU:=Web Servers/Proxies
  TITLE:=Dual-stack nftables TPROXY transparent proxy for official Xray-core
  PKGARCH:=all
  DEPENDS:=+xray-core +v2ray-geoip +v2ray-geosite \
    +kmod-nft-tproxy +kmod-nft-socket +kmod-nf-tproxy \
    +ip-full +ca-bundle
endef

define Package/xray-tproxy/description
  Minimal, official bare-core Xray (xray-core) dual-stack IPv4/IPv6 TCP/UDP
  transparent proxy service using native nftables TPROXY (table inet xray_tproxy)
  and Linux policy routing. Uses fwmark 0x1 (redirect) and so_mark 0xff (255,
  loop avoidance) which cooperate directly with firewall4 flowtable bypass rules
  so Airoha PPE hardware offloading continues accelerating direct traffic.
endef

define Package/xray-tproxy/conffiles
/etc/config/xray-tproxy
/etc/xray/config.json
endef

define Build/Compile
endef

define Package/xray-tproxy/install
	$(INSTALL_DIR) $(1)/etc/config
	$(INSTALL_CONF) ./files/xray-tproxy.config $(1)/etc/config/xray-tproxy

	$(INSTALL_DIR) $(1)/etc/init.d
	$(INSTALL_BIN) ./files/xray-tproxy.init $(1)/etc/init.d/xray-tproxy

	$(INSTALL_DIR) $(1)/etc/hotplug.d/iface
	$(INSTALL_BIN) ./files/xray-tproxy.hotplug $(1)/etc/hotplug.d/iface/90-xray-tproxy

	$(INSTALL_DIR) $(1)/etc/hotplug.d/firewall
	$(INSTALL_BIN) ./files/xray-tproxy-fw.hotplug $(1)/etc/hotplug.d/firewall/90-xray-tproxy

	$(INSTALL_DIR) $(1)/etc/xray
	$(INSTALL_DATA) ./files/config.json.example $(1)/etc/xray/config.tproxy.example
endef

$(eval $(call BuildPackage,xray-tproxy))
