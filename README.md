<div align="center">

<img src="package/luci-theme-openonu/htdocs/luci-static/openonu/logo_1024.png" width="88" height="88" alt="OpenONU Logo" />

# OpenONU

**Modern OpenWrt-Based Optical Network Unit (ONU) Firmware for Airoha AN7581 / AN7583 & Realtek RTL9617C (Taurus) Platforms**

**English** | [简体中文](README.zh-CN.md)

[![Kernel](https://img.shields.io/badge/Kernel-Linux%207.4--rc6%20%2F%206.18.66%20LTS-394eff?style=flat-square&logo=linux&logoColor=white)](configs/kernel-7.4.config)
[![Airoha](https://img.shields.io/badge/Airoha-AN7581%20%26%20AN7583%20(16%20Profiles)-1f2da0?style=flat-square)](target/linux/airoha)
[![Realtek](https://img.shields.io/badge/Realtek-RTL9617C%20Taurus%20(10%20Profiles)-007f39?style=flat-square)](target/linux/rtl9617c)
[![Release](https://img.shields.io/github/v/release/OpenONU/OpenONU?style=flat-square&color=394eff)](https://github.com/OpenONU/OpenONU/releases)
[![License](https://img.shields.io/badge/License-GPL--2.0-404042?style=flat-square)](LICENSE)

</div>

---

**OpenONU** is a unified, production-grade OpenWrt firmware distribution powered by **Linux `7.4-rc6`** (with Linux `6.18.66` LTS retained for local Airoha builds) supporting **two major 10G PON optical gateway SoC platforms** — **26 device profiles** in total:

1. **Airoha AN7581 (quad-core) & AN7583 (dual-core)** — 16 UBI FIT `.itb` profiles integrating the `pbs05/ponwrt` XPON/GPON/EPON stack, community & mainline hardware patches, safe **1.4 GHz CPU `turbo-mode` scaling** (default `1.2 GHz`), and wired-only NPU/crypto tailoring.
2. **Realtek RTL9617C (Taurus, quad-core)** — 10 FIT `.itb` profiles combining all clean-room drivers, board trees, and fixes from `lyq1996/rtl9617c-openwrt` and `crysister/rtl9617c-immortalwrt` upgraded to **Linux `7.4-rc6`**, featuring dual-core 800 MHz Taroko MIPS Packet Engines (**PE0/PE1 hardware offload + Wi-Fi WFO**), RTL8852CE/RTL8192XBE AP firmware `0.27.112`, Native ARM64 FXS, Tianyi TYFZA1 FTTR FPGA/ASIC support, first-packet L7 DPI QoS v2, IPTV v2, and Multi-WAN v2.

Both platforms share **FullCone NAT** (hashed O(1) tuple lookup + batched GC), **DAE `v2.1.3` eBPF/BTF** traffic routing engine, **USB 3.0 UASP + Samba 4 NAS**, **WireGuard & Tailscale** mesh networking, and the custom **OpenONU** frosted-glass LuCI web interface.

<img width="1306" height="876" alt="OpenONU Dashboard Light" src="https://github.com/user-attachments/assets/ae5d8e87-a86a-4f78-b133-6a3d9a47e145" />
<img width="1309" height="870" alt="OpenONU Dashboard Dark" src="https://github.com/user-attachments/assets/a376aa11-6528-40ce-85b2-7e412ea6fee1" />

> [!CAUTION]
> **Always back up your original optical calibration & board identity partitions** (`bosa`, `ri`, `factory`, `reservearea`, or vendor calibration partitions) before flashing!
> Losing optical calibration data will prevent the optical transceiver from registering or functioning properly.
> **Never cross-flash firmware or U-Boot across SoCs or board variants**: `Airoha AN7581`, `Airoha AN7583`, and `Realtek RTL9617C` images are strictly incompatible, and individual board profiles enforce `SUPPORTED_DEVICES` verification.

---

## 1. Dual-Platform Device & Firmware Matrix (26 Profiles)

All automated cloud workflows build **Linux `7.4-rc6`** FIT images (`openonu-*-squashfs-sysupgrade.itb` and `openonu-*-initramfs-recovery.itb`) with isolated per-device root filesystems (`CONFIG_TARGET_PER_DEVICE_ROOTFS=y`) so wired, Wi-Fi, FXS, and FTTR devices only receive packages matching their hardware.

### 1.1 Platform A: Airoha AN7581 & AN7583 (`target/linux/airoha` · 16 UBI FIT `.itb` Profiles)

> [!IMPORTANT]
> **Wired-Only Tailoring (AN7581 / AN7583 Flagship Models)**: Both flagship wired models (`XG-040G-MD` & `XG-040G-MF`) have no Wi-Fi, so MT7916/MT7996-specific WED / 98K NPU patches are intentionally excluded to avoid breaking stock NPU firmware loading; `eip93` is likewise not force-enabled (preventing DMA priority inversion from throttling throughput), with **ARM64 NEON AES** enabled on AN7581 and **ARMv8 Crypto Extensions** enabled on AN7583.

#### Airoha AN7581 (`airoha/an7581` · 4× Cortex-A53 · ARM64 NEON AES · up to 1.4 GHz Turbo)

| Vendor | Model | Profile | Wi-Fi | Hardware / Notes |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MD (UBI) | `nokia_xg-040g-md-ubi` | — | **Recommended for standard MD**: 1×2.5G (`lan1`, EN8811H) + 3×1G + **full USB 3.0** + EN7572 PON |
| **Nokia** | XG-040G-MD (USB-SFP) | `nokia_xg-040g-md-ubi-usb-sfp` | — | Reallocates USB 3.0 SerDes lane to 2.5G `lan5` (USB downgraded to USB 2.0, hardware mod only) |
| **Nokia** | XG-040G-TF (UBI) | `nokia_xg-040g-tf-ubi` | — | 1×2.5G + 3×1G + USB 3.0 + EN7572 PON |
| **Gemtek** | XG2010G | `gemtek_xg2010g` | — | 2×10G (RTL8261N) + 1×2.5G (EN8811H) + 1×1G + EN7572 PON |
| **FiberHome** | HG5382A | `fiberhome_hg5382a` | — | Parallel NAND + MaxLinear 2.5G PHY + `paged-bosa` |
| **FiberHome** | HG5585F (CT / CU) | `fiberhome_hg5585f-ct` / `-cu` | MT7916 | Parallel NAND + 2.5G + **full USB 3.0** + `paged-bosa` |
| **FiberHome** | HG5585F (USB-SFP) | `fiberhome_hg5585f-ct-usb-sfp` / `-cu-usb-sfp` | MT7916 | Reallocates USB 3.0 SerDes lane to 2.5G `lan5` |
| **FiberHome** | AN4475-G2 | `fiberhome_an4475-g2` | — | 2 MiB factory UBI layout + PCA953x LEDs + Realtek/Motorcomm PHY + USB 3.0 |
| **ZNXT** | ZN504XG-D | `znxt_zn504xg-d` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **ZNXT** | ZN515XG-D | `znxt_zn515xg-d` | MT7916 | 1×2.5G (EN8811H) + USB 3.0 + MT7916 calibration EEPROM + EN7572 PON |
| **UnionMan** | UNG00A | `unionman_ung00a` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **H3C** | HM2004-DU | `h3c_hm2004-du` | MT7916 | FTTR main gateway + 1×2.5G (EN8811H) + USB 3.0 + 1 MiB factory layout |

#### Airoha AN7583 (`airoha/an7583` · 2× Cortex-A53 · ARMv8 Crypto Extensions · up to 1.4 GHz Turbo)

| Vendor | Model | Profile | Wi-Fi | Hardware / Notes |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MF (UBI) | `nokia_xg-040g-mf-ubi` | — | 1×2.5G (`lan1`, EN8811H) + 3×1G (`lan2..4`) + **full USB 3.0** + EN7572 PON |
| **FiberHome** | HG5580A / HG5380A (UBI) | `fiberhome_hg5580a-ubi` | — | Universal UBI image for HG5580A & HG5380A (1×2.5G YT8821 + 3×1G + `paged-bosa` / EN7572) |

#### Airoha Platform Notes
- **`-usb-sfp` SerDes Multiplexing**: On AN7581 hardware, the USB 3.0 SuperSpeed differential lane is multiplexed with an HSGMII 2.5G SerDes lane. Only flash `-usb-sfp` variants if your hardware has been modified to route USB 3.0 pins to an external 2.5G SFP cage. For USB 3.0 storage / Samba 4 NAS usage, **always flash the standard `-ubi` build**.
- **Dual-Kernel Tree (`7.4-rc6` & `6.18.66` LTS)**: Cloud CI builds Linux `7.4-rc6` (`CONFIG_TESTING_KERNEL=y`) with all PonWrt, FullCone, parallel NAND, and community patches ported at `--fuzz=0`. The source tree also retains full Linux `6.18.66` LTS support for local builds.
- **AN7583 XG-PON Queue Recovery**: Upstream `openwrt-pon-drivers#19` noted occasional QDMA TX queue stalls under specific China Unicom XG-PON OLTs; both `xgpon_rx_overrun_recovery` and `xgpon_stock_bwmap=-1` (auto-enabled on AN7583) are built in.

---

### 1.2 Platform B: Realtek RTL9617C / Taurus (`target/linux/rtl9617c` · 10 FIT `.itb` Profiles)

Native **Linux `7.4-rc6`** support for the Realtek RTL9617C (Taurus) quad-core ARM64 Cortex-A53 10G PON SoC with dual 800 MHz Taroko MIPS Packet Engines (`PE0`/`PE1`), merging all upstream hardware drivers, security fixes, and board profiles from `lyq1996/rtl9617c-openwrt` and `crysister/rtl9617c-immortalwrt`.

| Vendor | Model | Profile | Interfaces | Wireless / WFO | FXS / FTTR |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Youhua** | PT1500-H10 2.5G | `youhua_pt1500_h10_2p5g` | 1×2.5G + 3×GE, 10G PON | — | Native ARM64 FXS (Le964x) |
| **Youhua** | PT1500-H01 2.5G | `youhua_pt1500_h01_2p5g` | 1×2.5G + 3×GE, 10G PON | — | — |
| **Youhua** | PT1570-H10-CU 2.5G | `youhua_pt1570_h10_cu_2p5g` | 1×2.5G + 3×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | Native ARM64 FXS (Le964x) |
| **Youhua** | PT1570-H10-CT 2.5G | `youhua_pt1570_h10_ct_2p5g` | 1×2.5G + 3×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO, shared LED) | Native ARM64 FXS (Le964x) |
| **Youhua** | PT1570-R10 4GE | `youhua_pt1570_r10_4ge` | 4×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | — |
| **Tianyi** | TYFCA1 2.5G (RTL9607DM) | `tianyi_tyfca1_2p5g` | 1×2.5G + 3×GE, GPON/EPON | RTL8852CE + RTL8192XBE (WFO) | — |
| **Tianyi** | TYFZA1 2.5G (FPGA) | `tianyi_tyfza1_2p5g` | 1×2.5G + 3×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | PEF31001 FXS + Pango 2.5G FTTR FPGA |
| **Tianyi** | TYFZA1 4GE (FPGA) | `tianyi_tyfza1_4ge` | 4×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | PEF31001 FXS + Pango 2.5G FTTR FPGA |
| **Tianyi** | TYFZA1 2.5G (ASIC) | `tianyi_tyfza1_2p5g_asic` | 1×2.5G + 3×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | PEF31001 FXS + UMM1001M FTTR ASIC |
| **Tianyi** | TYFZA1 4GE (ASIC) | `tianyi_tyfza1_4ge_asic` | 4×GE, 10G PON | RTL8852CE + RTL8192XBE (WFO) | PEF31001 FXS + UMM1001M FTTR ASIC |

---

## 2. Core Architecture & Patch Inventory

### 2.1 Airoha AN7581 / AN7583 Stack (`target/linux/airoha` & `package/pon/`)
- **Optical PON Stack & Multi-Vendor OLT Compatibility**:
  - Integrates `airoha-pon-frontends` (`en7572` & `paged-bosa` for GN28L95/UX3363), `airoha-xpon`, `airoha-ponctl`, `airoha-pon-daemons`, `airoha-pon-debug`, `luci-app-pon`, and `luci-app-iptv`.
  - **Laser Safety** (`openwrt-pon-drivers` PR #7 + PR #5): Prevents 107 mA laser overdrive under 10G-EPON when A0 is erased but A2 is calibrated; delegates default parameters to MD32 when both A0 and A2 are erased.
  - **XGS-PON & Link Self-Healing** (PR #14 + PR #18): 9.95328 Gb/s burst profile, broadcast ONU-ID `0x3fe`, EqD 4× scaling with overflow protection, EN7572 cold-boot `SYS_TX_READY` debounce, EPON LLID stall auto-reopen, and XG-PON O5 `RX MBI FIFO overrun` (`0x180`) recovery (`xgpon_rx_overrun_recovery`, 60s cooldown).
  - **OLT Profiles**: Retains up to 32 CTC VLAN instances (`BTreeMap`); supports **Huawei OLT** private MEs (`0xfff9`, `0xffb1`), `ANI-G (263)` instance `1`, `huawei_compat`; supports **China Unicom ALCL** XG-PON (`OLT-G 0`, `ANI-G 0x8001` SR, `VEIP 0xff01`, configurable `veip_entity_id`, `Circuit Pack 0xffff`, `omcc_version = '0xb2'`); IPTV bridge port `learning=0` / `isolate=1` (fixes error 1302).
  - **Security & Anti-Brick**: `memzero_explicit()` zeroing of OMCI MSK / PLOAM key buffers, symlink rejection on `/tmp/pon-board-data.bin`, `0600` (`umask 077`) backups, 16 MiB identity image cap, hardened `airoha_require_ubi_layout()` sysupgrade check, and distinct per-GDM MAC offsets (`933`).
- **Safe 1.4 GHz CPU `turbo-mode` Overclocking**:
  - Preserves exact factory `smcc_opp0..14` (`500..1200 MHz`) and appends `smcc_opp15..18` (`1250 / 1300 / 1350 / 1400 MHz`, `turbo-mode`, default `boost=0`).
  - Companion TF-A BL31 patch (`uboot-patches/002-tf-a-cpufreq-turbo-1400mhz.patch`) exposes `AVS_OP_GET_MAX_OPP (0xddddddd3)`; kernel `airoha-cpu-pmdomain` (`607-05`) automatically clamps unpatched stock BL31 to `1.2 GHz` (`-EOPNOTSUPP`) to prevent crashes.
- **Ethernet / PPE / PCS & NAND Storage**:
  - Parallel NAND controller + MediaTek ECC (`140`, `141`) and SPI-NAND BMT + extended flash IDs (Foresee, XTX, ESMT, Winbond, FMSH).
  - Native L2/L3 PPE flowtable offload (`930`–`961`), SRAM congestion threshold initialization (`947`, fixing 2.5G→1G burst drops), external PHY HSGMII RX lock recovery (`948/949`), dual-PPE MTU/UPDMEM sync (`952/953`), coherent NPU mailbox DMA (`924`), `pon0` GRO disable, multi-core IRQ affinity, and `ubi.fm_autoconvert=1`.
  - **Wired-Only Tailoring**: Deliberately excludes MT7916/MT7996-only WED / 98K NPU patches so stock NPU firmware loading stays intact on wired-only models, avoids forcing `eip93` (eliminating DMA priority inversion slowdowns), and selects **ARM64 NEON AES** on AN7581 and **ARMv8 Crypto Extensions** on AN7583.

### 2.2 Realtek RTL9617C (Taurus) Linux `7.4-rc6` Stack (`target/linux/rtl9617c/`)
- **Clean-Room Taurus SoC, Network & PON Drivers (`files-7.4/`, Upgraded for Linux 7.4)**:
  - `rtl9617c-ni` / `fe` / `te`: `phylink`, `page_pool`, hardware L2/L3 flowtable offload, 8-VoQ ETS + HW TBF + WRED + POL1/POL2, split RX drop counters, locked `rtl_ni_reset_rmw()` register serialization, and Port 4/6 2.5G SerDes 10/100M negotiation fix.
  - `rtl9617c-pon` + `rtl9617c-bosa`: Native 10G EPON / XG(S)-PON MAC, EPON PDC, XGTC OMCC AES retry, I2C BOSA DDMI & NVMEM calibration, serialized `realtek,taurus-soc` `syscon`, `120 °C` critical thermal guard, and TrustZone `no-map;` isolation.
  - **Linux 7.4 Kernel API Port**: Migrated `irq_domain_create_linear(of_fwnode_handle(np), ...)`, DesignWare PCIe `msi_irq_domain`, per-netns `arp_table()` / `ipv6_neigh_lookup()`, Linux 7.4 AES library (`struct aes_enckey` / `aes_prepareenckey`, `struct aes_key` / `aes_preparekey`), `<linux/hex.h>`, and `CONFIG_ARM64_LSUI=y`.
- **40 Zero-Fuzz Linux `7.4-rc6` Kernel Patches (`patches-7.4/`)**:
  - Unified flowtable `info->dev` + `upper_ifidx` tracking for macvlan/VLAN/PPPoE teardown (`652`, `658`), widened 32-bit `flow_offload_tuple` bitfield (`654`), L2TP/PPTP/DS-Lite/6RD hardware flowtable offload (`654`, `656`) cleanly merged with upstream 7.4 `ip6_tnl_fill_forward_path()`, `kmalloc_obj()` work lifetime (`655`), L2 padding trim (`657`), bridge `br_fdb_dst_port()` hardware flow learning (`660`), and pre-`dst_release()` neighbour recovery UAF fix (`661`).
- **Dual-Core 800 MHz Taroko MIPS Packet Engines, Wi-Fi WFO, FXS & FTTR**:
  - **PE Offload & WFO**: Source-built `pe-offload.bin` and `pe-radio.bin` (Clang/LLVM/LLD MIPS bare-metal) + `kmod-rtl9617c-pe` & `kmod-rtl9617c-wfo` with `rtl9617c-wfo.h` ABI guard.
  - **Dual-Band AX3000 Wireless**: `rtw89` (`RTL8852CE` + `RTL8192XBE`) with AP firmware `0.27.112` ([`package/firmware/rtw89-ap-firmware`](package/firmware/rtw89-ap-firmware/Makefile)) and shared Wi-Fi LED support (`youhua_pt1570_h10_ct_2p5g`).
  - **Native ARM64 FXS & FTTR**: `kmod-rtl9617c-fxs` + `luci-app-rtl9617c-fxs` on FXS-equipped boards; `openwrt-fttr` + `luci-app-fttr` + `kmod-tyfza1-cane-fpga` + high-Z `spi0_fpga_pins` pinmux on Tianyi TYFZA1 FPGA/ASIC boards.
  - **RTL9617C Native LuCI Suite**: `luci-app-rtl9617c-pon` (Rust OMCI `rtl9617c-pon-control`), `-pe`, `-qos-v2` (first-packet L7 DPI `kmod-rtl9617c-dpi` upgraded for Linux 7.4 AES API), `-iptv-v2` (`rtl9617c-iptv-msd` FCC/RTSP/ring-buffer hub + `rtl9617c-iptv-m2u-joiner` + `udpxy` + `omcproxy` dual-VLAN IGMP/WRONGVIF), `-multiwan`, `-status-temp`, and `-client-stats`.
  - **FIT/UBI Upgrade Hardening**: Integrated `fitblk` `fit_release_dev` wait, `nand.sh` UBI EBUSY retry, and `stage2` cleanup for safe sysupgrade.

### 2.3 Shared Cross-Platform Features (Airoha & Realtek)
- **OpenONU Frosted-Glass Web UI (`luci-theme-openonu`)**: Default theme on first boot (`/luci-static/openonu`, Simplified Chinese + HTTPS), pop-out frosted-glass (`backdrop-filter: blur(34px)`) tabbed module drawer, instant global search (`Ctrl / Cmd + K`), and one-click dark/light toggle.
- **FullCone NAT & Flowtable Coexistence**: `fullconenat-nft` (O(1) hashed tuple table + batched GC) + `libnftnl` + `nftables` + `firewall4` LuCI toggles with automatic bypass for policy-marked traffic and virtual tunnels (`tun*`/`utun*`/`tap*`/`dae*`) so normal LAN/WAN traffic preserves full hardware offload.
- **DAE `v2.1.3` eBPF Traffic Routing Engine**: Built from official source with `dae-geoip` & `dae-geosite`; kernel compiled with full `DEBUG_INFO_BTF`, `BPF_EVENTS`, `KPROBES`, `CGROUP_BPF`, and `XDP_SOCKETS`.
- **USB 3.0 Storage & Samba 4 NAS**: `kmod-usb3`, UASP (`kmod-usb-storage-uas`), in-kernel `ntfs3` / `exfat` / `ext4` / `vfat` (UTF-8), `block-mount`, **Samba 4** (`luci-app-samba4`), `wsdd2`, and `luci-app-hd-idle`.
- **WireGuard & Tailscale Mesh Networking**: In-kernel WireGuard (`kmod-wireguard`, `wireguard-tools`, `luci-proto-wireguard`, `qrencode` QR code in LuCI) and **Tailscale** (`kmod-tun` + `tailscale`).

---

## 3. Flashing & Quick Configuration Guide

### 3.1 Airoha AN7581 / AN7583 Installation (UBI Layout)
1. **Backup Factory Data**: Back up `bosa`, `ri`, `factory`, or `reservearea` (ideally a full flash dump) before modifying partitions.
2. **Install UBI-Capable U-Boot**: For XG-040G-MD / XG-040G-MF, use the Web-recovery U-Boot (`pbs05/uboot-an758x` with TF-A BL31 1.4 GHz OPP support, recovery UI at `http://192.168.0.1`).
3. **Verify UBI Volumes & Restore Calibration**: Confirm `fip`, `ubootenv`, `ubootenv2`, and board-specific `bosa`/`ri` or `factory` volumes exist and restore backed-up calibration data.
4. **Flash OpenONU Firmware**: Upload the matching `openonu-*-squashfs-sysupgrade.itb` (verify `SHA256SUMS.txt`). After reboot, access **`https://192.168.1.1`**.

### 3.2 Realtek RTL9617C Installation (FIT `.itb`)
1. **Backup Vendor Partitions**: Back up full NAND flash / vendor calibration partitions before first install.
2. **Verify Exact Board Profile**: Check `cat /tmp/sysinfo/board_name` (note: `pt1500-h10` vs `pt1500-h01`, `pt1570-h10-cu` vs `pt1570-h10-ct`, and `tyfza1` FPGA vs ASIC are strictly distinct).
3. **First Install / Recovery**: Load `openonu-*-rtl9617c-generic-<board>-initramfs-recovery.itb` into RAM via U-Boot TFTP (`bootm`), verify optical/network interfaces, then flash the production image.
4. **Sysupgrade**: Always verify integrity first, then upgrade:
   ~~~sh
   sysupgrade -T openonu-*-rtl9617c-generic-<board>-squashfs-sysupgrade.itb
   sysupgrade openonu-*-rtl9617c-generic-<board>-squashfs-sysupgrade.itb
   ~~~

### 3.3 Common PON OLT Tuning
- **Airoha (`/etc/config/pon`)**:
  - **ALCL (China Unicom XG-PON)**: `option omcc_version '0xb2'`, optional `option veip_entity_id '0x0701'` (`0x0a01`/`0xff01` built in).
  - **Huawei CTC EPON**: `option huawei_compat '1'`, `option force_service_ready '1'`, `option loid_padding 'leading'` (or `'trailing'`).
  - **Kernel Parameters**: `/sys/module/airoha_xpon/parameters/xgpon_stock_bwmap` (default `-1` auto) and `xgpon_rx_overrun_recovery` (enabled by default).
- **Realtek RTL9617C**: Configure PON mode (10G EPON / XG-PON / XGS-PON / GPON), LOID/SN/OMCI identity, PE offload, QoS v2 DPI, IPTV v2, Multi-WAN, FXS, and FTTR directly in the **OpenONU LuCI** web interface.

### 3.4 Enabling 1.4 GHz CPU Turbo Mode (Airoha AN7581 / AN7583 Only, Default = 1.2 GHz)
> [!WARNING]
> Requires flashing the companion **`bl31-u-boot.fip`** with 1.4 GHz OPP support (unpatched BL31 is safely clamped to `1.2 GHz`). Ensure adequate cooling before enabling `1.4 GHz`.

~~~sh
dmesg | grep airoha-cpu-pmdomain
uci set cpufreq.settings.boost='1' && uci commit cpufreq && /etc/init.d/cpufreq restart
cat /sys/devices/system/cpu/cpufreq/policy0/cpuinfo_cur_freq
# Revert to default 1.2 GHz:
uci set cpufreq.settings.boost='0' && uci commit cpufreq && /etc/init.d/cpufreq restart
~~~

### 3.5 USB 3.0 Storage & Samba 4 (Windows 11 24H2+ Compatible)
1. Mount your USB drive under **System → Mount Points**.
2. Set a Samba password (Windows 11 24H2+ blocks guest SMB access by default):
   ~~~sh
   smbpasswd -a root
   ~~~
3. Configure the share under **Services → Network Shares** (`Allowed users: root`, uncheck *Read-only*), then access `\\192.168.1.1`.

### 3.6 WireGuard, Tailscale & DAE `v2.1.3` eBPF Engine
- **WireGuard**: Configure under **Network → Interfaces → Add new interface (WireGuard VPN)** and scan the built-in QR code (`qrencode`).
- **Tailscale**:
  ~~~sh
  /etc/init.d/tailscale enable && /etc/init.d/tailscale start
  tailscale up --advertise-routes=192.168.1.0/24 --accept-routes
  ~~~
- **DAE eBPF Routing Engine**:
  ~~~sh
  cp /etc/dae/config.dae.example /etc/dae/config.dae && chmod 0600 /etc/dae/config.dae
  nano /etc/dae/config.dae
  uci set dae.config.enabled='1' && uci commit dae
  /etc/init.d/dae enable && /etc/init.d/dae start
  ~~~
  > **Coexistence Tip**: Add `100.64.0.0/10`, your WireGuard subnet, and UDP ports `41641` / `51820` as `direct` rules in `/etc/dae/config.dae`.

---

## 4. Building from Source

### 4.1 Automated Cloud Builds (GitHub Actions)
Two independent workflows are provided under **Actions**:
- **Airoha AN7581 & AN7583 (16 profiles)**: **`Build OpenONU AN7581 & AN7583 Firmware (Linux 7.4 UBI .itb)`** ([`.github/workflows/build-firmware.yml`](.github/workflows/build-firmware.yml))
- **Realtek RTL9617C Fleet (10 profiles)**: **`Build OpenONU RTL9617C Fleet (Linux 7.4 FIT .itb)`** ([`.github/workflows/build-rtl9617c.yml`](.github/workflows/build-rtl9617c.yml))

Each workflow compiles all target profiles with isolated per-device rootfs, verifies image counts, generates `SHA256SUMS.txt`, and publishes a GitHub Release automatically.

### 4.2 Local Manual Build (Ubuntu 24.04 LTS)
~~~bash
# 1. Install host dependencies (Clang/LLVM/LLD + pahole for eBPF/BTF & Taroko MIPS PE firmware)
sudo apt-get update && sudo apt-get install -y \
  build-essential clang llvm lld dwarves flex bison g++ gawk gettext git \
  libncurses-dev libssl-dev libelf-dev libdw-dev libzstd-dev zlib1g-dev \
  python3-dev python3-setuptools python3-pyelftools swig rsync unzip \
  wget curl file time xsltproc zstd xz-utils cmake ninja-build pkg-config \
  cpio bc kmod libgnutls28-dev uuid-dev

# 2. Update, patch, and install feeds (run patch-feeds.py before update -i & install -a)
./scripts/feeds update -a
python3 scripts/patch-feeds.py --strict
./scripts/feeds update -i
./scripts/feeds install -a

# 3a. Airoha AN7581/AN7583 — Linux 7.4-rc6 (omit kernel-7.4.config for Linux 6.18.66 LTS)
cat configs/xg040gmd.config configs/common.config configs/kernel-7.4.config > .config

# 3b. Realtek RTL9617C — Linux 7.4-rc6 (example: Youhua PT1570-H10-CU 2.5G)
{
  echo "CONFIG_TARGET_rtl9617c=y"
  echo "CONFIG_TARGET_rtl9617c_generic=y"
  echo "CONFIG_TARGET_rtl9617c_generic_DEVICE_youhua_pt1570_h10_cu_2p5g=y"
  cat configs/rtl9617c.config
} > .config

# 4. Resolve config & compile
make defconfig
make download -j8
make -j"$(nproc)"
~~~

---

## 5. Credits & License

- Built upon [OpenWrt](https://openwrt.org/), the Linux Kernel, and [`OpenWRT-fanboy/OpenW1700k`](https://github.com/OpenWRT-fanboy/OpenW1700k).
- **Airoha AN7581 / AN7583** PON stack and board support adapted from [`pbs05/ponwrt`](https://github.com/pbs05/ponwrt) and [`Li-tian-suo/ponwrt-hg5380a`](https://github.com/Li-tian-suo/ponwrt-hg5380a).
- **Realtek RTL9617C (Taurus)** platform drivers, device trees, PE/WFO/FXS/FTTR packages, and fixes ported to Linux 7.4 from [`lyq1996/rtl9617c-openwrt`](https://github.com/lyq1996/rtl9617c-openwrt), [`crysister/rtl9617c-immortalwrt`](https://github.com/crysister/rtl9617c-immortalwrt), [`crysister/rtl9617c-packages`](https://github.com/crysister/rtl9617c-packages), [`crysister/rtl9617c-toys`](https://github.com/crysister/rtl9617c-toys), and [`LazuliKao/openwrt-fttr`](https://github.com/LazuliKao/openwrt-fttr).
- Licensed under **GPL-2.0** (with LuCI components under **Apache-2.0**). See [`LICENSE`](LICENSE) for details.
