ARCH:=aarch64
SUBTARGET:=an7583
BOARDNAME:=AN7583
CPU_TYPE:=cortex-a53
KERNELNAME:=Image dtbs
FEATURES+=pwm

DEFAULT_PACKAGES += \
	airoha-an7583-npu-firmware kmod-leds-gpio \
	kmod-gpio-button-hotplug kmod-nf-conntrack-bridge uboot-envtools

define Target/Description
	Build firmware images for Airoha an7583 ARM based boards.
endef

