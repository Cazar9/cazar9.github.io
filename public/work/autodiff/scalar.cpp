// C++17 companion to the portfolio's one-neuron Autodiff Lab.
// Build: g++ -std=c++17 -O2 -Wall -Wextra scalar.cpp -o scalar
#include <array>
#include <cmath>
#include <cstddef>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <vector>

class Tape {
public:
    using Id = std::size_t;
    struct Edge { Id parent; double derivative; };
    struct Value { double data; std::vector<Edge> parents; double grad = 0; };

    Id scalar(double data, std::vector<Edge> parents = {}) {
        nodes.push_back({data, std::move(parents)});
        return nodes.size() - 1;
    }
    Id add(Id a, Id b) {
        return scalar(nodes.at(a).data + nodes.at(b).data, {{a, 1}, {b, 1}});
    }
    Id mul(Id a, Id b) {
        const double x = nodes.at(a).data, y = nodes.at(b).data;
        return scalar(x * y, {{a, y}, {b, x}});
    }
    Id tanh(Id a) {
        const double y = std::tanh(nodes.at(a).data);
        return scalar(y, {{a, 1 - y * y}});
    }
    void backward(Id root) {
        for (auto& node : nodes) node.grad = 0;
        nodes.at(root).grad = 1;
        // Parents precede children by construction. Keep both edges of x*x.
        for (Id i = root + 1; i > 0; --i) {
            const auto& node = nodes[i - 1];
            for (const auto& edge : node.parents)
                nodes.at(edge.parent).grad += node.grad * edge.derivative;
        }
    }
    const Value& operator[](Id id) const { return nodes.at(id); }

private:
    std::vector<Value> nodes;
};

using Inputs = std::array<double, 4>; // input, weight, bias, target

double reference(const Inputs& v) {
    const double error = std::tanh(v[0] * v[1] + v[2]) - v[3];
    return 0.5 * error * error;
}

void check(double actual, double expected) {
    if (!(std::abs(actual - expected) < 1e-7))
        throw std::runtime_error("Numerical check failed");
}

void verify(const Inputs& v) {
    Tape tape;
    const auto x = tape.scalar(v[0]), w = tape.scalar(v[1]);
    const auto b = tape.scalar(v[2]), target = tape.scalar(v[3]);
    const auto prediction = tape.tanh(tape.add(tape.mul(x, w), b));
    const auto error = tape.add(prediction, tape.mul(tape.scalar(-1), target));
    const auto loss = tape.mul(tape.scalar(0.5), tape.mul(error, error));
    tape.backward(loss);
    check(tape[loss].data, reference(v));

    const std::array ids{x, w, b, target};
    constexpr double h = 1e-5;
    for (std::size_t i = 0; i < ids.size(); ++i) {
        Inputs plus = v, minus = v;
        plus[i] += h;
        minus[i] -= h;
        check(tape[ids[i]].grad, (reference(plus) - reference(minus)) / (2 * h));
    }
    std::cout << "loss " << tape[loss].data << "  dw " << tape[w].grad
              << "  db " << tape[b].grad << '\n';
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    verify({1.2, 0.5, -0.2, 0.85}); // browser defaults
    verify({-0.8, 1.5, 0.4, -0.3});
    verify({0, 0, 0, 0});
    verify({2, -2, -2, 0.9});

    Tape tape;
    const auto a = tape.scalar(3);
    const auto y = tape.add(tape.mul(a, a), a);
    tape.backward(y);
    check(tape[a].grad, 7);
    tape.backward(y);
    check(tape[a].grad, 7); // previous pass must not leak into this one
    std::cout << "All checks passed.\n";
}
