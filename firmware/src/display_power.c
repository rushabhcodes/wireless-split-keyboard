/* Power raw panel before the display driver initializes; no deep sleep yet.
 * 60Hz EXTCOMIN thread remains running during normal system-on idle.
 */
#include <zephyr/device.h>
#include <zephyr/drivers/gpio.h>
#include <zephyr/init.h>
#include <zephyr/kernel.h>
static int display_power_init(void) {
    const struct device *gpio = DEVICE_DT_GET(DT_NODELABEL(gpio1));
    if (!device_is_ready(gpio)) return -ENODEV;
    int ret = gpio_pin_configure(gpio, 11, GPIO_OUTPUT_ACTIVE);
    k_msleep(10);
    return ret;
}
SYS_INIT(display_power_init, POST_KERNEL, 70);
