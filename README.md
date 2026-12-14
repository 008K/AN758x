<div align="center">

<img src="package/luci-theme-openonu/htdocs/luci-static/openonu/logo_1024.png" width="88" height="88" alt="OpenONU Logo" />

# OpenONU · AN758x

**Modern OpenWrt-Based Optical Network Unit (ONU) Firmware for Airoha AN7581 & AN7583 Platforms**

**English** | [简体中文](README.zh-CN.md)

[![Kernel](https://img.shields.io/badge/Kernel-Linux%207.4--rc6%20%2F%206.18.66%20LTS-394eff?style=flat-square&logo=linux&logoColor=white)](configs/kernel-7.4.config)
[![Platform](https://img.shields.io/badge/SoC-Airoha%20AN7581%20%26%20AN7583-1f2da0?style=flat-square)](target/linux/airoha)
[![Targets](https://img.shields.io/badge/Targets-16%20UBI%20Profiles-007f39?style=flat-square)](.github/workflows/build-firmware.yml)
[![Release](https://img.shields.io/github/v/release/OpenONU/AN758x?style=flat-square&color=394eff)](https://github.com/OpenONU/AN758x/releases)
[![License](https://img.shields.io/badge/License-GPL--2.0-404042?style=flat-square)](LICENSE)

</div>

---

**OpenONU** is a high-performance firmware distribution built on mainline OpenWrt (supporting both **Linux `7.4-rc6`** and **Linux `6.18.66` LTS**) for **Airoha AN7581 (quad-core)** and **AN7583 (dual-core)** optical network units. It integrates the `pbs05/ponwrt` XPON/GPON/EPON optical stack, latest mainline & community AN7581/AN7583 hardware patches, critical PonWrt security and stability fixes, **safe 1.4 GHz CPU `turbo-mode` scaling** (default `boost=0` at 1.2 GHz), **FullCone NAT**, **DAE v2.1.3** eBPF traffic routing engine, **USB 3.0 UASP + Samba 4 NAS**, **WireGuard & Tailscale** mesh networking, and the custom **OpenONU** frosted-glass LuCI web interface.
<img width="1306" height="876" alt="Screenshot 2026-12-14 114444" src="https://github.com/user-attachments/assets/ae5d8e87-a86a-4f78-b133-6a3d9a47e145" />
<img width="1309" height="870" alt="Screenshot 2026-12-14 114518" src="https://github.com/user-attachments/assets/a376aa11-6528-40ce-85b2-7e412ea6fee1" />
> [!CAUTION]
> **Always back up your original `bosa` (optical calibration), `ri` (SN/MAC identity), `factory`, or `reservearea` partitions/volumes before flashing!**
> Losing optical calibration data will prevent the optical transceiver from registering or functioning properly.
> **Never cross-flash firmware or U-Boot across SoCs**: `AN7581` (quad-core) and `AN7583` (dual-core) images are not interchangeable.

---

## 1. Supported Devices & Firmware Matrix

All automated cloud releases build **Linux `7.4-rc6`** UBI FIT images (`openonu-*-squashfs-sysupgrade.itb` and `openonu-*-initramfs-recovery.itb`) with isolated per-device root filesystems (`CONFIG_TARGET_PER_DEVICE_ROOTFS=y`).

### 1.1 Airoha AN7581 (`airoha/an7581` · 4× Cortex-A53 · NEON AES · up to 1.4 GHz Turbo)

| Vendor | Model | Profile | Wi-Fi | Hardware / Notes |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MD (UBI) | `nokia_xg-040g-md-ubi` | — | **Recommended for standard MD**: 1×2.5G (`lan1`, EN8811H) + 3×1G + **full USB 3.0** + EN7572 PON |
| **Nokia** | XG-040G-MD (USB-SFP) | `nokia_xg-040g-md-ubi-usb-sfp` | — | Reallocates USB 3.0 SerDes lane to 2.5G `lan5` (USB downgraded to USB 2.0) |
| **Nokia** | XG-040G-TF (UBI) | `nokia_xg-040g-tf-ubi` | — | 1×2.5G + 3×1G + USB 3.0 + EN7572 PON |
| **Gemtek** | XG2010G | `gemtek_xg2010g` | — | 2×10G (RTL8261N) + 1×2.5G (EN8811H) + 1×1G + EN7572 PON |
| **FiberHome** | HG5382A | `fiberhome_hg5382a` | — | Parallel NAND + MaxLinear 2.5G PHY + paged BOSA |
| **FiberHome** | HG5585F (CT / CU) | `fiberhome_hg5585f-ct` / `-cu` | MT7916 | Parallel NAND + 2.5G + **full USB 3.0** + paged BOSA |
| **FiberHome** | HG5585F (USB-SFP) | `fiberhome_hg5585f-ct-usb-sfp` / `-cu-usb-sfp` | MT7916 | Reallocates USB 3.0 SerDes lane to 2.5G `lan5` |
| **FiberHome** | AN4475-G2 | `fiberhome_an4475-g2` | — | 2 MiB factory UBI layout + PCA953x LEDs + Realtek/Motorcomm PHY + USB 3.0 |
| **ZNXT** | ZN504XG-D | `znxt_zn504xg-d` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **ZNXT** | ZN515XG-D | `znxt_zn515xg-d` | MT7916 | 1×2.5G (EN8811H) + USB 3.0 + MT7916 calibration EEPROM + EN7572 PON |
| **UnionMan** | UNG00A | `unionman_ung00a` | — | 1×2.5G (EN8811H) + 3×1G + EN7572 PON |
| **H3C** | HM2004-DU | `h3c_hm2004-du` | MT7916 | FTTR main gateway + 1×2.5G (EN8811H) + USB 3.0 + 1 MiB factory layout |

### 1.2 Airoha AN7583 (`airoha/an7583` · 2× Cortex-A53 · ARMv8 Crypto Extensions · up to 1.4 GHz Turbo)

| Vendor | Model | Profile | Wi-Fi | Hardware / Notes |
| :--- | :--- | :--- | :---: | :--- |
| **Nokia** | XG-040G-MF (UBI) | `nokia_xg-040g-mf-ubi` | — | 1×2.5G (`lan1`, EN8811H) + 3×1G (`lan2..4`) + **full USB 3.0** + EN7572 PON |
| **FiberHome** | HG5580A / HG5380A (UBI) | `fiberhome_hg5580a-ubi` | — | Universal UBI image for HG5580A & HG5380A (1×2.5G YT8821 + 3×1G + paged BOSA / EN7572) |

### 1.3 Upstream Notes & Precautions
- **`-usb-sfp` SerDes Multiplexing**: On AN7581 hardware, the USB 3.0 SuperSpeed differential lane is multiplexed with an HSGMII 2.5G SerDes lane. Only flash `-usb-sfp` variants if your hardware has been modified to route USB 3.0 pins to an external 2.5G SFP cage. For USB 3.0 storage / Samba 4 NAS usage, **always flash the standard `-ubi` build**.
- **Linux `7.4-rc6` vs `6.18.66` LTS**: Cloud CI builds use Linux `7.4-rc6` (`CONFIG_TESTING_KERNEL=y`) with all PonWrt, FullCone, parallel NAND, and community patches ported at `--fuzz=0`. The source tree also retains full Linux `6.18.66` LTS support for local builds.
- **AN7583 XG-PON Queue Recovery**: Upstream `openwrt-pon-drivers#19` noted occasional QDMA TX queue stalls under specific China Unicom XG-PON OLTs; both `xgpon_rx_overrun_recovery` and `xgpon_stock_bwmap=-1` (auto-enabled on AN7583) are built in.

---

## 2. Core Architecture & Patch Inventory

### 2.1 Optical PON Drivers & Userspace (`package/pon/`)
- **Full Stack Integration**: `airoha-pon-frontends` (`en7572` & `paged-bosa` for GN28L95/UX3363), `airoha-xpon`, `airoha-ponctl`, `airoha-pon-daemons`, `airoha-pon-debug`, `luci-app-pon`, and `luci-app-iptv`.
- **Laser Safety Protection** (`openwrt-pon-drivers` PR #7 + PR #5): Prevents 107 mA laser overdrive under 10G-EPON when A0 is erased but A2 is calibrated; delegates default parameters to MD32 when both A0 and A2 are erased.
- **XGS-PON Registration & Bandwidth Map** (PR #14 + PR #18): 9.95328 Gb/s burst profile support, broadcast ONU-ID `0x3fe`, EqD 4× scaling with overflow protection, and `xgpon_stock_bwmap` (default `-1`, auto-enabled on AN7583).
- **Link Self-Healing**:
  - EN7572 cold-boot `SYS_TX_READY` debounce + automatic EPON LLID stall reopen.
  - XG-PON O5 sustained `RX MBI FIFO overrun` (`0x180`) automatic reset recovery (`xgpon_rx_overrun_recovery`, 60s cooldown).
- **Multi-Vendor OLT Compatibility**:
  - Retains all CTC VLAN instances pushed by the OLT (`BTreeMap`, up to 32 instances).
  - **Huawei OLT**: Private capability MEs (`0xfff9`, `0xffb1`), `ANI-G (263)` instance `1`, and `huawei_compat` options (54-byte identity block, `force_service_ready`, legacy leaf/action `SET_OK`).
  - **ALCL (Nokia / Alcatel-Lucent) China Unicom XG-PON OLT**: `OLT-G 0`, `ANI-G 0x8001` with SR indication, `VEIP 0xff01`, configurable `veip_entity_id` (e.g. `0x0701`), `Circuit Pack 0xffff`, and `omcc_version = '0xb2'`.
  - Configurable 24-byte LOID padding direction (`leading` / `trailing`), raw hex view, `pon-reopen`, and automatic IPTV multicast bridge port `learning=0` / `isolate=1` (fixes IPTV error 1302).
  - LuCI Overview optical transceiver status card and online PON mode switch reboot guard.
- **Security Hardening & Anti-Brick**:
  - `memzero_explicit()` zeroing of OMCI MSK / PLOAM key buffers on error paths.
  - Rejects `/tmp/pon-board-data.bin` symlinks; locks backup and diagnostic archives to `0600` (`umask 077`); enforces 16 MiB `MAX_IDENTITY_IMAGE_SIZE` limit.
  - Hardened `airoha_require_ubi_layout()` in `an7581` / `an7583` `platform.sh` verifying `nand_find_volume` and `fip/data_bytes` readability before sysupgrade.
  - Distinct MAC address offsets (`gdm2/pon0=0`, `gdm1/DSA=1`, `gdm4/lan1=2`, `lan5=3`) plus shared fallback MAC base across GDMs (`933`).

### 2.2 Dual-Kernel Support & Hardware Patches (Linux `7.4-rc6` & `6.18.66` LTS)
- **Safe 1.4 GHz CPU `turbo-mode` Overclocking (AN7581 & AN7583)**:
  - Preserves exact factory `smcc_opp0..14` = `500..1200 MHz` 1:1 mapping and appends `smcc_opp15..18` = `1250 / 1300 / 1350 / 1400 MHz` marked as `turbo-mode` (`performance` governor enabled by default).
  - Companion U-Boot TF-A BL31 patch (`uboot-patches/002-tf-a-cpufreq-turbo-1400mhz.patch`) adds `PCW 0x19..0x1C` (`posdiv=0`), upper-bound checks in `en7523_armpll_set()`, and `AVS_OP_GET_MAX_OPP (0xddddddd3)` returning max OPP index `18`.
  - Kernel `airoha-cpu-pmdomain` (`607-05`) probes `AVS_OP_GET_MAX_OPP` at boot: if running on unpatched stock BL31, it automatically clamps to index `14` (`1.2 GHz`) and rejects `state >= 15` with `-EOPNOTSUPP` to prevent crashes.
- **NAND Flash & Storage**:
  - Airoha EN7581 parallel NAND controller & MediaTek ECC support (`140`, `141`, and `pnand`/`pnand_ecc` DT nodes).
  - SPI-NAND BMT support and extended flash IDs: Foresee `F35SQB002G`, XTX `XT26G01C`/`XT26G02C`, ESMT `F50L2G41XA`, Winbond `W25N04LV`, FMSH `FM25G02B`.
- **Airoha Ethernet / PPE / PCS & Runtime Tuning**:
  - Native L2 bridge & L3 inet hardware flowtable offload, L2B entry layout fix (`930`), WAN IPv6 PPPoE offload (`931`), bridge FDB port offload (`932`), TX retry & software drop counters (`939/950`), NPU cached firmware info & IPv6 SMAC (`941`), explicit PSE read selector (`946`), LAN/WAN SRAM congestion threshold initialization (`947`, fixing 2.5G→1G burst drops), PCS error propagation & external PHY HSGMII RX lock recovery (`948/949`), bridge fastpath TTL/Hop Limit preservation (`951/960`), dual-PPE MTU & UPDMEM sync (`952/953`), cross-ingress L2 collision protection (`961`), coherent NPU mailbox DMA (`924`), and fraglist GRO disabled by default (`980`).
  - Automatic GRO disable on `pon0`, multi-core QDMA/xPON/MT7916 IRQ affinity distribution, `procd` watchdog period clamped to AN7581 28s hardware limit, 8 MiB socket buffers, TCP BBR + `fq_codel` / CAKE SQM, and `ubi.fm_autoconvert=1` fast UBI attach.

### 2.3 OpenONU Frosted Web UI (`luci-theme-openonu`)
- **Default Theme**: Automatically registered and activated on first boot (`luci.main.mediaurlbase='/luci-static/openonu'`, default hostname `OpenONU`).
- **Translucent Pop-Out Tabbed Module Manager**: Click any topbar category or the **Modules** button to open a frosted-glass (`backdrop-filter: blur(34px)`) tabbed drawer with vertical category tabs on the left and modular icon cards on the right.
- **Instant Global Search (`Ctrl/Cmd + K`)**: Real-time fuzzy filtering across all LuCI categories and sub-pages in English and Chinese with full keyboard navigation (`↑` `↓` `Enter` `Esc`).
- **One-Click Dark / Light Mode**: Instant appearance toggle in the topbar (defaults to deep-graphite dark mode, zero-flash first paint, and syncs `data-darkmode` for third-party LuCI plugins).

### 2.4 FullCone NAT, eBPF Routing Engine, USB 3.0 NAS & Mesh VPN
- **FullCone NAT & Flowtable Coexistence**: `fullconenat-nft` (with 6.12+ compatibility, port-range reuse, and BH spinlock fixes) + `libnftnl 1.3.2` + `nftables 1.1.7` + `firewall4` LuCI toggles. `firewall4` automatically bypasses hardware flowtable offloading for marked policy traffic and virtual tunnel devices (`tun*`/`utun*`/`tap*`/`dae*`) so direct traffic retains full Airoha PPE hardware acceleration.
- **DAE `v2.1.3` eBPF Traffic Routing Engine**: Built from official `dae-full-src.tar.xz` with `trace` tag, `dae-geoip`, and `dae-geosite`; kernel compiled with full `DEBUG_INFO_BTF`, `BPF_EVENTS`, `KPROBES`, `CGROUP_BPF`, and `XDP_SOCKETS`.
- **Full-Speed USB 3.0 Storage & Samba 4 NAS**: Includes `kmod-usb3`, UASP (`kmod-usb-storage-uas`), in-kernel `ntfs3` / `exfat` / `ext4` / `vfat` with UTF-8/CP437 codepages, `block-mount` LuCI mount points, **Samba 4** (`luci-app-samba4`), `wsdd2` Windows network discovery, and `luci-app-hd-idle` HDD spin-down.
- **WireGuard & Tailscale Mesh Networking**: In-kernel WireGuard (`kmod-wireguard`, `wireguard-tools`, `luci-proto-wireguard`, plus `qrencode` for one-click mobile QR code generation in LuCI) and **Tailscale** (`kmod-tun` + `tailscale`).

---

## 3. Flashing & Quick Configuration Guide

### 3.1 UBI Layout & Firmware Installation
1. **Backup Factory Data**: Back up `bosa`, `ri`, `factory`, or `reservearea` (and ideally a full flash dump) from stock firmware or temporary initramfs before modifying partitions.
2. **Install UBI-Capable U-Boot**: For XG-040G-MD / XG-040G-MF, use the Web-recovery U-Boot (`uboot-xg040gmd` / `uboot-xg040gmf` based on `pbs05/uboot-an758x` with TF-A BL31 1.4 GHz OPP support and recovery UI at `http://192.168.0.1`).
3. **Verify UBI Volumes & Restore Calibration**: Ensure base UBI volumes (`fip`, `ubootenv`, `ubootenv2`, and board-specific `bosa`/`ri` or `factory`) exist and restore your backed-up calibration data.
4. **Flash OpenONU Firmware**: Upload the matching `openonu-*-squashfs-sysupgrade.itb` image (or boot `*-initramfs-recovery.itb` first from U-Boot, then sysupgrade). After reboot, access **`https://192.168.1.1`**.

### 3.2 Common PON OLT Tuning (`/etc/config/pon`)
- **ALCL (China Unicom XG-PON OLT)**: Under `config pon 'pon0'`, set `option omcc_version '0xb2'` and optionally `option veip_entity_id '0x0701'` (`0x0a01` and `0xff01` are built in).
- **Huawei CTC EPON OLT**: Set `option huawei_compat '1'`, `option force_service_ready '1'`, and `option loid_padding 'leading'` (or `'trailing'`).
- **Kernel Module Parameters**: `/sys/module/airoha_xpon/parameters/xgpon_stock_bwmap` (default `-1` auto) and `xgpon_rx_overrun_recovery` (enabled by default).

### 3.3 Enabling 1.4 GHz CPU Turbo Mode (Optional, Default = 1.2 GHz)
> [!WARNING]
> **Thermal & BL31 Prerequisites**:
> 1. Requires flashing the companion **`bl31-u-boot.fip`** with 1.4 GHz OPP support (unpatched BL31 is automatically detected by `airoha-cpu-pmdomain` and safely clamped to `1.2 GHz`).
> 2. ONT enclosures are passively cooled; enabling `1.4 GHz` increases SoC temperature. Ensure adequate ventilation or add a heatsink/fan.

~~~sh
# 1. Verify BL31 turbo support (should report: max CPU OPP state: 18 (turbo supported))
dmesg | grep airoha-cpu-pmdomain

# 2. Enable 1.4 GHz turbo-mode (persists across reboots & sysupgrade)
uci set cpufreq.settings.boost='1'
uci commit cpufreq
/etc/init.d/cpufreq restart

# 3. Verify current CPU frequency (should report 1400000 kHz)
cat /sys/devices/system/cpu/cpufreq/policy0/scaling_governor
cat /sys/devices/system/cpu/cpufreq/policy0/cpuinfo_cur_freq

# 4. Revert to default 1.2 GHz
uci set cpufreq.settings.boost='0' && uci commit cpufreq && /etc/init.d/cpufreq restart
~~~

### 3.4 USB 3.0 Storage & Samba 4 File Sharing (Windows 11 24H2+ Compatible)
1. **Mount USB Drive**: Plug in your USB 3.0 drive, navigate to **System → Mount Points**, click *Generate Config*, enable your partition (e.g. `/mnt/sda1`), and click *Save & Apply*.
2. **Set Samba Password** (Windows 11 24H2+ blocks unauthenticated guest SMB shares by default):
   ~~~sh
   smbpasswd -a root
   ~~~
3. **Configure Share**: Navigate to **Services → Network Shares**, add `/mnt/sda1`, set *Allowed users* to `root`, uncheck *Read-only*, and save. Connect from your PC via `\\192.168.1.1`.

### 3.5 WireGuard & Tailscale Mesh Networking
- **WireGuard**: Navigate to **Network → Interfaces → Add new interface...**, select protocol **WireGuard VPN**, generate keys, and add peers. Click the QR code button (`qrencode`) to scan directly from the WireGuard mobile app.
- **Tailscale**:
  ~~~sh
  /etc/init.d/tailscale enable && /etc/init.d/tailscale start
  tailscale up --advertise-routes=192.168.1.0/24 --accept-routes
  ~~~

### 3.6 Enabling DAE eBPF Routing Engine (`v2.1.3`)
~~~sh
cp /etc/dae/config.dae.example /etc/dae/config.dae
chmod 0600 /etc/dae/config.dae
nano /etc/dae/config.dae   # Edit routing & policy rules
uci set dae.config.enabled='1' && uci commit dae
/etc/init.d/dae enable && /etc/init.d/dae start
~~~
> **Coexistence Tip**: When running DAE alongside Tailscale or WireGuard, add `100.64.0.0/10`, your WireGuard subnet, and UDP ports `41641` / `51820` as `direct` rules in `/etc/dae/config.dae`.

---

## 4. Building from Source

### 4.1 Automated Cloud Build (GitHub Actions)
Go to **Actions → `Build OpenONU AN7581 & AN7583 Firmware (Linux 7.4 UBI .itb)` → Run workflow**. Two parallel Ubuntu 24.04 jobs build all 14 AN7581 and 2 AN7583 UBI `.itb` profiles simultaneously and publish a unified Release with `SHA256SUMS.txt`.

### 4.2 Local Manual Build (Ubuntu 24.04 LTS)
~~~bash
# 1. Install host dependencies (including clang/llvm/lld & pahole for eBPF/BTF)
sudo apt-get update && sudo apt-get install -y \
  build-essential clang llvm lld dwarves flex bison g++ gawk gettext git \
  libncurses-dev libssl-dev libelf-dev libdw-dev libzstd-dev zlib1g-dev \
  python3-dev python3-setuptools python3-pyelftools swig rsync unzip \
  wget curl file time xsltproc zstd xz-utils cmake ninja-build pkg-config \
  cpio bc kmod libgnutls28-dev uuid-dev

# 2. Update & install feeds
./scripts/feeds update -a && ./scripts/feeds install -a
python3 scripts/patch-feeds.py --strict

# 3a. Configure Linux 6.18.66 LTS (example: XG-040G-MD or XG-040G-MF)
cat configs/xg040gmd.config configs/common.config > .config

# 3b. Or configure Linux 7.4-rc6 (append configs/kernel-7.4.config)
cat configs/xg040gmd.config configs/common.config configs/kernel-7.4.config > .config

# 4. Resolve config & compile
make defconfig
make download -j8
make -j"$(nproc)"
~~~

---

## 5. Credits & License

- Built upon [OpenWrt](https://openwrt.org/), the Linux Kernel, and [`OpenWRT-fanboy/OpenW1700k`](https://github.com/OpenWRT-fanboy/OpenW1700k).
- Optical PON stack and board support adapted from [`pbs05/ponwrt`](https://github.com/pbs05/ponwrt) and [`Li-tian-suo/ponwrt-hg5380a`](https://github.com/Li-tian-suo/ponwrt-hg5380a).
- This repository is licensed under **GPL-2.0** (with LuCI components under **Apache-2.0**). See [`LICENSE`](LICENSE) for details.
